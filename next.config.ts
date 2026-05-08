import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/who-we-are",
        destination: "/pages/who-we-are",
      },
      {
        source: "/what-we-do",
        destination: "/pages/what-we-do",
      },
      {
        source: "/work-with-us",
        destination: "/pages/work-with-us",
      },
      {
        source: "/news-blog",
        destination: "/pages/news-blog",
      },
      {
        source: "/news-blog/:slug",
        destination: "/pages/news-blog/:slug",
      },
      {
        source: "/contact",
        destination: "/pages/contact",
      },
    ];
  },
};

export default nextConfig;
