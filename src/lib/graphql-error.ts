// graphql-error.ts - Extract a user-facing message from GraphQL errors.
//
// Why: when class-validator fails in the API, Nest's GraphQL error `message` is
// "Bad Request Exception"; the real messages are in extensions.originalError.message (array).
// Apollo Client v4 puts the error list in `errors`, v3 in `graphQLErrors` — both are checked.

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
