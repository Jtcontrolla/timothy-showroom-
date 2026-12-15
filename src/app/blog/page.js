import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import ArticleCard from "@/components/blog/ArticleCard";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import JsonLd from "@/components/ui/JsonLd";
import { BrandIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/siteConfig";
import { getBlogPosts } from "@/lib/blog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Blog",
  description: "Articles, lessons and practical insights on technology, AI, software development, creativity and building digital products.",
  path: "/blog",
});

function MediumIcon(props) {
  return <BrandIcon name="medium" {...props} />;
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const featured = posts.find((p) => p.featured) || posts[0];
  const rest = posts.filter((p) => p !== featured);
  const medium = siteConfig.socialLinks.medium;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Writing on Medium"
        title="Thoughts, Ideas & Insights."
        description="Read articles, lessons, observations, and practical insights on technology, AI, software development, creativity, and building digital products."
        breadcrumbs={crumbs}
        aside={
          <div className="glass flex items-center gap-4 rounded-3xl p-4 pr-6">
            <span className="relative h-16 w-16 overflow-hidden rounded-2xl bg-bg-3">
              <Image src="/assets/covers/img-1526.webp" alt="Timothy" fill sizes="64px" className="object-cover grayscale" />
            </span>
            <span>
              <span className="block font-semibold tracking-tight">Written by {siteConfig.author}</span>
              <span className="mt-0.5 block text-sm text-muted">Published on Medium</span>
            </span>
          </div>
        }
      >
        <div className="mt-8">
          {medium ? (
            <Button href={medium} external icon={MediumIcon}>
              Follow on Medium
            </Button>
          ) : (
            <p className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-strong px-4 py-2 text-sm text-muted">
              <MediumIcon className="h-4 w-4" /> Medium profile link coming soon
            </p>
          )}
        </div>
      </PageHeader>

      <section className="container-x" aria-label="Articles">
        {featured ? (
          <>
            <Reveal>
              <ArticleCard post={featured} featured />
            </Reveal>
            {rest.length > 0 && (
              <Reveal stagger className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
                {rest.map((post) => (
                  <ArticleCard key={post.url} post={post} />
                ))}
              </Reveal>
            )}
          </>
        ) : (
          <EmptyState
            icon={MediumIcon}
            title="First articles are on the way"
            description="New writing on AI, software development and building digital products will be listed here as it's published on Medium."
          >
            <Button href="/products" variant="ghost" size="sm">
              Explore the showroom meanwhile
            </Button>
          </EmptyState>
        )}
      </section>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
