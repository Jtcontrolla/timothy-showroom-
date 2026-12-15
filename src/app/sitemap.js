import { siteConfig } from "@/data/siteConfig";
import { getPublishedProducts } from "@/lib/productUtils";

export default function sitemap() {
  const base = siteConfig.url;
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/short-courses", priority: 0.8, changeFrequency: "weekly" },
    { path: "/guides", priority: 0.8, changeFrequency: "weekly" },
    { path: "/gifts", priority: 0.8, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ].map((p) => ({ url: `${base}${p.path}`, lastModified: new Date(), changeFrequency: p.changeFrequency, priority: p.priority }));

  const products = getPublishedProducts().map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(p.updatedAt || p.createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...products];
}
