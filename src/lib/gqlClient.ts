// api/client.ts

import envconfig from "@/config/envConfig";
import { fetchWithRefresh } from "@/lib/auth-fetch";

const GRAPHQL_ENDPOINT = envconfig.graphqlApi as string;

// backend-এর error code (যেমন EMAIL_NOT_VERIFIED) ফ্রন্টএন্ডে পৌঁছে দেওয়ার জন্য
export class GraphQLRequestError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = "GraphQLRequestError";
    this.code = code;
  }
}

export const graphqlRequest = async (query: string, variables: Record<string, any> = {}) => {
  const res = await fetchWithRefresh(GRAPHQL_ENDPOINT, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const result = await res.json();

  if (result.errors) {
    const first = result.errors[0];
    throw new GraphQLRequestError(
      first?.message || "GraphQL Error",
      first?.extensions?.code,
    );
  }

  return result.data;
};
