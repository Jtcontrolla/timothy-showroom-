import Link from "next/link";
import { ArrowRight, Clock, Download } from "lucide-react";
import ProductCover from "@/components/products/ProductCover";
import { getCategory } from "@/data/categories";
import { formatPrice, getCardCtaLabel, getProductAction, productHref } from "@/lib/productUtils";

function StatusBadge({ product }) {
  const action = getProductAction(product);
  if (product.isFree && action.kind !== "unavailable") {
    return <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-on-accent">Free</span>;
  }
  if (action.kind === "unavailable") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
        {product.isFree ? "Free · Soon" : "Coming soon"}
      </span>
    );
  }
  return null;
}

export default function ProductCard({ product, priority = false, sizes }) {
  const category = getCategory(product.category);
  const meta = [product.duration, product.learningFormat || product.fileFormat].filter(Boolean);

  return (
    <article className="card-ring group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-bg-2 shadow-[var(--shadow)] transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[var(--shadow-hover)] focus-within:-translate-y-1.5">
      <div className="p-2 pb-0">
        <ProductCover product={product} priority={priority} sizes={sizes} badge={<StatusBadge product={product} />} className="aspect-[4/5] rounded-[1.35rem]" />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
        <p className="eyebrow">{category?.singular}</p>
        <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.02em] text-fg">
          <Link href={productHref(product)} className="outline-none after:absolute after:inset-0 after:z-[3] after:rounded-[1.75rem] focus-visible:after:outline-2 focus-visible:after:outline-accent">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.shortDescription || product.description}</p>

        {meta.length > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-2">
            {product.duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                {product.duration}
              </span>
            )}
            {(product.learningFormat || product.fileFormat) && (
              <span className="inline-flex items-center gap-1.5">
                {!product.duration && <Download className="h-3.5 w-3.5 text-muted" aria-hidden="true" />}
                {product.learningFormat || `${product.fileFormat} download`}
              </span>
            )}
          </p>
        )}

        <div className="flex-1" aria-hidden="true" />
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="text-lg font-semibold tracking-tight text-fg">
            {product.isFree ? <span className="text-accent-ink">Free</span> : formatPrice(product)}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-fg-2 transition-colors group-hover:text-fg" aria-hidden="true">
            {getCardCtaLabel(product)}
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
