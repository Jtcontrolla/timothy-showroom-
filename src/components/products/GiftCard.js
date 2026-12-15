import Link from "next/link";
import ProductCover from "@/components/products/ProductCover";
import ProductAction from "@/components/products/ProductAction";
import { productHref } from "@/lib/productUtils";

/** Free resource card — the action button downloads / opens the resource directly. */
export default function GiftCard({ product }) {
  return (
    <article className="card-ring group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-bg-2 shadow-[var(--shadow)] transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[var(--shadow-hover)]">
      <div className="p-2 pb-0">
        <Link href={productHref(product)} tabIndex={-1} aria-hidden="true" className="block">
          <ProductCover
            product={product}
            className="aspect-[5/4] rounded-[1.35rem]"
            badge={<span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-on-accent">Free</span>}
          />
        </Link>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{product.format}</p>
        <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.02em]">
          <Link href={productHref(product)} className="transition hover:text-accent-ink">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>
        <div className="flex-1" />
        <div className="relative z-[4] mt-6">
          <ProductAction product={product} size="md" showNote={false} />
        </div>
      </div>
    </article>
  );
}
