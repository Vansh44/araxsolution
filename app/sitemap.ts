import type { MetadataRoute } from "next";
import { blogPosts } from "./lib/blogData";
import { navLinks, site } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...navLinks.map((l) => l.href), "/contact"];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...blogPosts.map((post) => ({
      url: `${site.url}/news-blog/${post.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
