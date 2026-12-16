import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Categories from "@/components/home/Categories";
import NewReleases from "@/components/home/NewReleases";
import PopularProducts from "@/components/home/PopularProducts";
import FreeGiftsPreview from "@/components/home/FreeGiftsPreview";
import BlogPreview from "@/components/home/BlogPreview";
import FinalCTA from "@/components/home/FinalCTA";
import SectionHeading from "@/components/ui/SectionHeading";
import ComingSoonStrip from "@/components/products/ComingSoonStrip";
import { categories } from "@/data/categories";
import {
  getCategoriesWithCounts,
  getComingSoonProducts,
  getFeaturedProducts,
  getFreeProducts,
  getNewReleases,
  getPaidProducts,
  getPopularProducts,
  hasCoverArt,
} from "@/lib/productUtils";
import { getBlogPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = {
  ...buildMetadata({ path: "/" }),
  title: { absolute: "Timothy Showroom | Digital Products, Short Courses & Practical Guides" },
};

export default async function HomePage() {
  const paid = getPaidProducts();
  const featured = getFeaturedProducts(4);
  const free = getFreeProducts();
  const posts = await getBlogPosts();

  // Hero cover stack: three featured products (falls back to newest).
  const stack = (featured.length >= 3 ? featured : paid).slice(0, 3).map((p) => ({
    id: p.id,
    title: p.title,
    format: p.format,
    image: p.image,
    imagePosition: p.imagePosition || "50% 50%",
    art: hasCoverArt(p),
    aspect: p.imageAspect || "1 / 1",
  }));

  // Real counts from the catalogue — no invented numbers.
  const stats = [
    { label: "Products", value: String(paid.length).padStart(2, "0") },
    { label: "Categories", value: String(categories.length).padStart(2, "0") },
    { label: "Free gifts", value: String(free.length).padStart(2, "0") },
  ];

  return (
    <>
      <Hero stack={stack} stats={stats} />
      <FeaturedProducts products={featured} />

      <section className="container-x py-20 sm:py-28" aria-labelledby="categories-heading">
        <SectionHeading
          eyebrow="Explore categories"
          title={<span id="categories-heading">Find exactly what you need.</span>}
          description="Five shelves, one showroom. Pick a category and start exploring."
        />
        <Categories categories={getCategoriesWithCounts()} />
      </section>

      <NewReleases products={getNewReleases(4)} />
      <ComingSoonStrip products={getComingSoonProducts()} />
      <PopularProducts products={getPopularProducts(5)} />
      <FreeGiftsPreview gifts={free} />
      <BlogPreview posts={posts} />
      <FinalCTA />
    </>
  );
}
