import type { MetadataRoute } from "next";
import { blogs } from "@/lib/blogs";

const base = "https://nityam-jha-portfolio.vercel.app";
const portrait = base + "/Nityam%20Jha.jpeg";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const core: MetadataRoute.Sitemap = [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1.0, images: [portrait] },
    { url: base + "/services", lastModified, changeFrequency: "weekly", priority: 0.9, images: [portrait] },
    { url: base + "/resume", lastModified, changeFrequency: "monthly", priority: 0.85, images: [portrait] },
    { url: base + "/contact", lastModified, changeFrequency: "monthly", priority: 0.85, images: [portrait] },
    { url: base + "/site-map", lastModified, changeFrequency: "monthly", priority: 0.7, images: [portrait] },
    { url: base + "/blogs", lastModified, changeFrequency: "weekly", priority: 0.85 },
  ];
  const articles: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: base + "/blogs/" + post.slug,
    lastModified: new Date(post.publishedAt + "T12:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.75,
  }));
  return [...core, ...articles];
}
