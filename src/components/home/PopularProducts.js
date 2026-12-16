import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { getCategory } from "@/data/categories";
import { formatPrice, hasCoverArt, productHref } from "@/lib/productUtils";

/**
 * Popular products as an editorial index list — a deliberate contrast to the card grids.
 * Products are marked `popular: true` in data/products.js (no invented sales figures).
 */
export default function PopularProducts({ products }) {
  if (!products.length) return null;
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="popular-heading">
      <SectionHeading
        eyebrow="Popular picks"
        title={<span id="popular-heading">Where most people start.</span>}
        description="A short list of the showroom's go-to products."
        action={
          <Button href="/products" variant="outline" size="sm">
            Browse everything
          </Button>
        }
      />
      <Reveal as="ol" stagger className="border-t border-line">
        {products.map((p, i) => (
          <li key={p.id} className="border-b border-line">
            <Link href={productHref(p)} className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 sm:gap-8 sm:py-7">
              <span className="w-8 font-mono text-sm text-muted transition-colors group-hover:text-accent-ink sm:w-12">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex min-w-0 items-center gap-4 sm:gap-6">
                <span className="relative hidden h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-bg-3 sm:block">
                  <Image src={p.image} alt="" fill sizes="56px" className={hasCoverArt(p) ? "object-cover" : "cover-img object-cover"} style={{ objectPosition: p.imagePosition }} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-lg font-semibold tracking-[-0.02em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 sm:text-2xl">
                    {p.title}
                  </span>
                  <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {[getCategory(p.category)?.singular, p.duration || p.fileFormat].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </span>
              <span className="flex items-center gap-4 sm:gap-6">
                <span className="hidden text-lg font-semibold tracking-tight sm:block">{formatPrice(p)}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
