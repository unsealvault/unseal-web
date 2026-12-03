// envConfig.ts
const envconfig = {
  graphqlApi: process.env.NEXT_PUBLIC_GRAPHQL_URL,
  internalGraphqlApi: process.env.INTERNAL_GRAPHQL_URL || "http://localhost:4001/graphql",
  uploadthingToken: process.env.UPLOADTHING_TOKEN,
  // Paddle.js (client-side token — secret API key নয়, ফ্রন্টএন্ডে রাখা নিরাপদ)
  paddleClientToken: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
  paddleEnv: process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox",
};

export default envconfig;
