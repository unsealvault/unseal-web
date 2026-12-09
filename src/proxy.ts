import { NextResponse, NextRequest } from "next/server";
import { getCurrentUser } from "./actions/auth";
import envconfig from "@/config/envConfig";

const AuthRoutes = ["/login", "/register"];

type Role = keyof typeof roleBasedRoutes;

const roleBasedRoutes = {
  USER: [/^\/dashboard/, /^\/profile/, /^\/payment-history/, /^\/points/], 
  ADMIN: [/^\/admin/],
};

// accessToken cookie-র মেয়াদ (১৫ মিনিট) শেষ হলে ব্রাউজার সেটা পাঠায়ই না — কিন্তু refreshToken (৭ দিন) থাকে।
// তখন লগইনে পাঠানোর আগে এখানে server-to-server refresh করে নতুন cookie-গুলো response-এ বসিয়ে দিই।
async function refreshSession(refreshToken: string) {
  try {
    const res = await fetch(envconfig.internalGraphqlApi, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: `refreshToken=${refreshToken}`,
      },
      body: JSON.stringify({
        query: "mutation RefreshToken { refreshToken { accessToken } }",
      }),
      cache: "no-store",
    });
    const json = await res.json();
    const accessToken: string | undefined = json?.data?.refreshToken?.accessToken;
    if (!accessToken) return null;

    return { accessToken, setCookies: res.headers.getSetCookie() };
  } catch (error) {
    console.error("Proxy refresh error:", error);
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthRoute = AuthRoutes.includes(pathname);

  const accessToken = request.cookies.get("token")?.value || request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  const redirectToLogin = () => {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    const res = NextResponse.redirect(loginUrl);
    res.cookies.delete("token");
    res.cookies.delete("accessToken");
    res.cookies.delete("refreshToken");
    return res;
  };

  let user: Awaited<ReturnType<typeof getCurrentUser>> = null;
  let newCookies: string[] = [];

  // ১) বর্তমান accessToken দিয়ে চেষ্টা
  if (accessToken) {
    try {
      user = await getCurrentUser(request);
    } catch (error) {
      console.error("Middleware Auth Error:", error);
    }
  }

  // ২) না হলে (token নেই / expired) refreshToken দিয়ে নতুন session
  if (!user && refreshToken) {
    const refreshed = await refreshSession(refreshToken);
    if (refreshed) {
      try {
        user = await getCurrentUser(request, refreshed.accessToken);
        if (user) newCookies = refreshed.setCookies;
      } catch (error) {
        console.error("Middleware Auth Error (after refresh):", error);
      }
    }
  }

  // refresh হয়ে থাকলে নতুন Set-Cookie গুলো যে response-ই ফেরত যাক, তাতে বসবে
  const respond = (res: NextResponse) => {
    newCookies.forEach((c) => res.headers.append("set-cookie", c));
    return res;
  };

  if (!user) {
    if (isAuthRoute) return NextResponse.next();
    return redirectToLogin();
  }

  if (isAuthRoute) {
    const redirectPath = user.role === "ADMIN" ? "/admin" : "/dashboard";
    return respond(NextResponse.redirect(new URL(redirectPath, request.url)));
  }

  if (user?.role && roleBasedRoutes[user.role as Role]) {
    const routes = roleBasedRoutes[user.role as Role];
    if (routes.some((route) => pathname.match(route))) {
      return respond(NextResponse.next());
    }
  }

  return respond(NextResponse.redirect(new URL("/", request.url)));
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/dashboard/:path*",
    "/profile/:path*",
    "/payment-history/:path*",
    "/points/:path*",
    "/admin/:path*",
  ],
};