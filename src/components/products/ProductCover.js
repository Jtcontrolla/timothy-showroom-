import Image from "next/image";
import { LogoMark } from "@/components/ui/Logo";
import { getCategory } from "@/data/categories";
import { hasCoverArt } from "@/lib/productUtils";

const DEFAULT_SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw";

/**
 * Product cover.
 *  - Finished cover art (/assets/products/…) is shown whole and in full colour,
 *    in a frame of its exact shape (product.imageAspect) at full width.
 *  - Photographs get the monochrome "TS edition" treatment: format chip,
 *    TS mark and edition line. Hovering the parent `.group` brings back colour.
 */
export default function ProductCover({ product, sizes = DEFAULT_SIZES, priority = false, badge, className = "aspect-[4/5]", large = false }) {
  const alt = `${product.title} — ${product.format} cover`;

  if (hasCoverArt(product)) {
    // The frame takes the cover's own shape at full card width, so the
    // artwork fills it edge to edge: nothing cropped, no empty bands.
    const frame = className.replace(/(^|\s)\S*?(aspect-\S+|h-full|min-h-\S+)(?=\s|$)/g, " ").trim();
    return (
      <div className={`relative w-full overflow-hidden bg-bg-3 ${frame}`} style={{ aspectRatio: product.imageAspect || "1 / 1" }}>
        <Image src={product.image} alt={alt} fill sizes={sizes} priority={priority} className="art-img object-cover" />
        {badge && <div className={`absolute right-0 top-0 ${large ? "p-6" : "p-4"}`}>{badge}</div>}
      </div>
    );
  }

  const category = getCategory(product.category);
  const year = (product.createdAt || "").slice(0, 4);
  return (
    <div className={`grain relative overflow-hidden bg-bg-3 ${className}`}>
      <Image
        src={product.image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="cover-img object-cover"
        style={{ objectPosition: product.imagePosition || "50% 50%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" aria-hidden="true" />

      <div className={`absolute inset-x-0 top-0 flex items-start justify-between ${large ? "p-6" : "p-4"}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {product.format}
        </span>
        {badge}
      </div>

      <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between text-white ${large ? "p-6" : "p-4"}`}>
        <div className="font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.16em] text-white/70">
          <span className="block">{category?.singular}</span>
          <span className="block text-white/45">TS · Edition {year}</span>
        </div>
        <LogoMark className={large ? "h-10 w-10" : "h-7 w-7"} framed={false} />
      </div>
    </div>
  );
}
