import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers(){
    return [
      {source:'/:path*',
        headers: [
          {
            key: 'referrer-policy', value: 'no-referrer'
          }
        ]
      }
    ]
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
