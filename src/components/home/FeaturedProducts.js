import Link from "next/link";
import { ArrowUpRight, Clock, FileText } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ProductCover from "@/components/products/ProductCover";
import ProductCard from "@/components/products/ProductCard";
import { getCategory } from "@/data/categories";
import { formatPrice, getCardCtaLabel, getProductAction, productHref } from "@/lib/productUtils";

function Spotlight({ product }) {
  const action = getProductAction(product);
  return (
    <article className="card-ring group relative grid overflow-hidden rounded-[2rem] bg-bg-2 shadow-[var(--shadow)] transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] md:grid-cols-2">
      <div className="p-2 md:pr-0">
        <ProductCover product={product} large sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[4/5] rounded-[1.6rem] md:aspect-auto md:h-full md:min-h-[30rem]" />
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="eyebrow">{getCategory(product.category)?.singular}</span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <span className="eyebrow !text-accent-ink">Featured</span>
        </div>
        <h3 className="mt-6 text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl">
          <Link href={productHref(product)} className="outline-none after:absolute after:inset-0 after:z-[3]">
            {product.title}
          </Link>
        </h3>
        <p className="mt-5 text-pretty leading-relaxed text-muted">{product.longDescription || product.description}</p>

        {product.whatYouWillLearn?.length > 0 && (
          <ul className="mt-6 space-y-2.5">
            {product.whatYouWillLearn.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-3 text-sm text-fg-2">
                <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {product.duration && (
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" /> {product.duration}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4" aria-hidden="true" /> {product.learningFormat || product.format}
            </span>
            {action.kind === "unavailable" && (
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" /> Coming soon
              </span>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6">
            <span className="text-3xl font-semibold tracking-tight">{formatPrice(product)}</span>
            <span className="inline-flex h-12 items-center gap-3 rounded-full bg-invert pl-5 pr-2 text-sm font-medium text-on-invert" aria-hidden="true">
              {getCardCtaLabel(product)}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-on-invert/10 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts({ products }) {
  if (!products.length) return null;
  const [lead, ...rest] = products;
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="featured-heading">
      <SectionHeading
        eyebrow="Featured collection"
        title={<span id="featured-heading">Handpicked from the showroom.</span>}
        description="Selected courses, guides and e-books worth starting with."
        action={
          <Button href="/products" variant="outline" size="sm">
            View all products
          </Button>
        }
      />
      <Reveal>
        <Spotlight product={lead} />
      </Reveal>
      {rest.length > 0 && (
        <Reveal stagger className="mt-6 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {rest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>
      )}
    </section>
  );
}
