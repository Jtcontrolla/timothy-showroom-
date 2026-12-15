import { PenLine } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/SocialIcons";
import ArticleCard from "@/components/blog/ArticleCard";
import { siteConfig } from "@/data/siteConfig";

export default function BlogPreview({ posts }) {
  const medium = siteConfig.socialLinks.medium;
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="blog-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal stagger className="lg:col-span-5">
          <p className="eyebrow mb-4 flex items-center gap-3">
            <span className="h-px w-6 bg-accent-ink/70" aria-hidden="true" />
            Writing on Medium
          </p>
          <h2 id="blog-heading" className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            Thoughts, Ideas &amp; Insights.
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted">
            Read articles, lessons, observations, and practical insights on technology, AI, software development, creativity, and building digital products.
          </p>
          <div className="mt-8">
            <Button href={medium || "/blog"} external={!!medium} icon={medium ? undefined : PenLine}>
              Read My Articles
            </Button>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          {posts.length > 0 ? (
            <Reveal stagger className="grid gap-4">
              {posts.slice(0, 3).map((post) => (
                <ArticleCard key={post.url} post={post} compact />
              ))}
            </Reveal>
          ) : (
            <Reveal className="glass relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 sm:p-10">
              <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
              <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-invert text-on-invert">
                <BrandIcon name="medium" className="h-6 w-6" />
              </span>
              <div className="relative mt-12">
                <p className="text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                  Long-form notes on AI, software and the craft of building digital products.
                </p>
                <p className="mt-4 text-muted">Articles from Medium will appear here as they are published.</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
