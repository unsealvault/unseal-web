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
    profilePhoto?: string;
    status: boolean;
    createdAt: string;
    updatedAt: string;
  } | null;
};

// accessToken দিলে cookie-র বদলে সেটা ব্যবহার হয় (proxy-তে refresh-এর পর নতুন token দিয়ে যাচাইয়ের জন্য)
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

// ⚠️ শুধু Next-এর নিজের host-এর cookie মোছে। API যে cookie সেট করেছে (ভিন্ন host/domain attribute) সেটা এখান থেকে
// মোছা যায় না — সেজন্য আগে client থেকে `logoutUser()` (backend-এর `logout` mutation) কল করুন।
export async function logout() {
  const cookieStore = cookies();

  (await cookieStore).delete("accessToken");
  (await cookieStore).delete("refreshToken");
}