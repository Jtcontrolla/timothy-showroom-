import { ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/productUtils";

export default function ArticleCard({ post, compact = false, featured = false }) {
  const meta = [post.publishedAt && formatDate(post.publishedAt), post.readingTime].filter(Boolean);
  return (
    <article
      className={`card-ring group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-bg-2 shadow-[var(--shadow)] transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] ${
        featured ? "p-8 sm:p-12" : compact ? "p-6" : "p-7"
      }`}
    >
      <div className="flex items-center gap-3">
        {featured && <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-wider text-on-accent">Featured</span>}
        {meta.length > 0 && <p className="eyebrow">{meta.join(" · ")}</p>}
      </div>
      <h3 className={`mt-4 text-balance font-semibold tracking-[-0.025em] ${featured ? "text-3xl leading-tight sm:text-4xl" : "text-xl leading-snug"}`}>
        <a href={post.url} target="_blank" rel="noopener noreferrer" className="outline-none after:absolute after:inset-0 after:z-[3]">
          {post.title}
        </a>
      </h3>
      {post.description && <p className={`mt-3 text-pretty leading-relaxed text-muted ${compact ? "line-clamp-2 text-sm" : ""}`}>{post.description}</p>}
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg-2 transition-colors group-hover:text-fg" aria-hidden="true">
        Read Article
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
