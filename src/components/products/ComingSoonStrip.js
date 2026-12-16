import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { getCategory } from "@/data/categories";
import { formatPrice, thumbClass } from "@/lib/productUtils";

/** Teaser row for products with status "coming-soon". Not clickable — nothing to buy yet. */
export default function ComingSoonStrip({ products, title = "On the way" }) {
  if (!products.length) return null;
  return (
    <section className="container-x py-10" aria-label={title}>
      <Reveal className="glass flex flex-col gap-6 rounded-[1.75rem] p-5 sm:p-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3 md:w-48 md:shrink-0">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
          <p className="eyebrow !text-fg">{title}</p>
        </div>
        <ul className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap">
          {products.map((p) => (
            <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-line bg-bg-2 p-2 pr-5">
              <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-xl">
                <Image src={p.image} alt="" fill sizes="48px" className={thumbClass(p)} style={{ objectPosition: p.imagePosition }} />
              </span>
              <span>
                <span className="block font-medium leading-tight">{p.title}</span>
                <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                  {getCategory(p.category)?.singular} · {formatPrice(p)} · Coming soon
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
