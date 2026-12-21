import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  cacheComponents: true,
  partialPrefetching: true,

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/post-:id(\\d+)-comments",
          destination: "/posts/:id/comments",
        },
        {
          source: "/post-:id(\\d+)",
          destination: "/posts/:id",
        },
      ],
    };
  },

  async redirects() {
    return [
      {
        source: "/posts/:id(\\d+)/comments",
        destination: "/post-:id-comments",
        permanent: true,
      },
      {
        source: "/posts/:id(\\d+)",
        destination: "/post-:id",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
