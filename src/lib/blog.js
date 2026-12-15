import { blogPosts } from "@/data/blogPosts";
import { siteConfig } from "@/data/siteConfig";

const decode = (s = "") =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"))?.[1] || "");

function toIsoDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}

/** Parses a Medium RSS feed into the same shape as entries in data/blogPosts.js. */
async function fetchMediumFeed(url) {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
      const html = tag(item, "content:encoded") || tag(item, "description");
      const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const words = text.split(" ").length;
      return {
        title: tag(item, "title"),
        url: tag(item, "link").split("?")[0],
        publishedAt: toIsoDate(tag(item, "pubDate")),
        description: text.slice(0, 180).replace(/\s\S*$/, "") + (text.length > 180 ? "…" : ""),
        readingTime: words > 50 ? `${Math.max(1, Math.round(words / 230))} min read` : "",
        image: html.match(/<img[^>]+src="([^"]+)"/)?.[1] || "",
        tags: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => decode(m[1])).slice(0, 3),
      };
    });
  } catch {
    return [];
  }
}

/** Manual posts + (optionally) Medium feed posts, newest first. */
export async function getBlogPosts() {
  const remote = siteConfig.mediumFeedUrl ? await fetchMediumFeed(siteConfig.mediumFeedUrl) : [];
  const seen = new Set();
  return [...blogPosts, ...remote]
    .filter((p) => p.title && p.url && !seen.has(p.url) && seen.add(p.url))
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
}
