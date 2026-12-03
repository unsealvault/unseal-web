// graphql-error.ts - GraphQL এরর থেকে ইউজারকে দেখানোর মতো মেসেজ বের করা।
//
// কেন দরকার: API-তে class-validator ফেল করলে Nest-এর GraphQL এরর-এর `message` হয়
// "Bad Request Exception"; আসল মেসেজগুলো থাকে extensions.originalError.message-এ (অ্যারে)।
// Apollo Client v4-এ এরর লিস্ট `errors`-এ, v3-এ `graphQLErrors`-এ — দুটোই দেখা হয়।

interface GqlErrorLike {
  message?: string;
  extensions?: {
    originalError?: { message?: string | string[] };
  };
}

export function getGraphQLErrorMessage(
  err: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (typeof err !== "object" || err === null) return fallback;

  const e = err as {
    message?: string;
    errors?: GqlErrorLike[];
    graphQLErrors?: GqlErrorLike[];
  };

  const first = e.errors?.[0] ?? e.graphQLErrors?.[0];
  const original = first?.extensions?.originalError?.message;

  if (Array.isArray(original) && original.length > 0) return original[0];
  if (typeof original === "string" && original) return original;

  return first?.message || e.message || fallback;
}
