"use server";

import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import { GET_ME } from "@/graphql/auth";
import { apolloServer } from "@/lib/apollo-server";



type GetMeQuery = {
  me: {
    _id: string;
    name: string;
    email: string;
    role: string;
    profilePhoto?: string | null;
    status: boolean;
    createdAt: string;
    updatedAt: string;
  } | null;
};

// If accessToken is given, use it instead of the cookie (to verify with the new token after refresh in proxy)
export async function getCurrentUser(
  request: NextRequest,
  accessToken?: string,
) {
  const client = await apolloServer(accessToken);
  
  const { data } = await client.query<GetMeQuery>({
    query: GET_ME
  });
  
  const userData = data?.me || null; 
  return userData;
}

// ⚠️ Only clears cookies on Next's own host. Cookies set by the API (different host/domain) can't be cleared here —
// so call `logoutUser()` (backend `logout` mutation) from the client first.
export async function logout() {
  const cookieStore = cookies();

  (await cookieStore).delete("accessToken");
  (await cookieStore).delete("refreshToken");
}