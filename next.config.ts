import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // পুরনো /public-vault লিংক যেন নষ্ট না হয়
      { source: '/public-vault', destination: '/public-letters', permanent: true },
    ];
  },
};

export default nextConfig;
