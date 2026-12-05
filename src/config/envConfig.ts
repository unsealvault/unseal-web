// envConfig.ts
const envconfig = {
  graphqlApi: process.env.NEXT_PUBLIC_GRAPHQL_URL,
  internalGraphqlApi: process.env.INTERNAL_GRAPHQL_URL || "http://localhost:4001/graphql",
  uploadthingToken: process.env.UPLOADTHING_TOKEN,
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  paddleClientToken: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
  paddleEnv: process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox",
};

export default envconfig;
