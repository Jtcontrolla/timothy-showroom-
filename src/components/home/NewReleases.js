import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/products/ProductCard";
import { formatDate } from "@/lib/productUtils";

/** Latest products by createdAt — horizontal snap rail on small screens, grid on desktop. */
export default function NewReleases({ products }) {
  if (!products.length) return null;
  return (
    <section className="py-20 sm:py-28" aria-labelledby="new-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="New releases"
          title={<span id="new-heading">Fresh in the showroom.</span>}
          description="The latest products, newest first."
          action={
            <Button href="/products?sort=newest" variant="outline" size="sm">
              View All
            </Button>
          }
        />
      </div>
      <Reveal
        stagger
        className="no-scrollbar container-x flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:gap-6 lg:grid lg:grid-cols-4 lg:overflow-visible"
      >
        {products.map((p) => (
          <div key={p.id} className="w-[78%] shrink-0 snap-start min-[520px]:w-[46%] lg:w-auto">
            <p className="mb-3 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Added <time dateTime={p.createdAt}>{formatDate(p.createdAt)}</time>
            </p>
            <ProductCard product={p} sizes="(min-width: 1024px) 22vw, (min-width: 520px) 46vw, 78vw" />
          </div>
        ))}
      </Reveal>
    </section>
  );
}
