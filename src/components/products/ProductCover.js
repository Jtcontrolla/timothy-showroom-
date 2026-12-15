import Image from "next/image";
import { LogoMark } from "@/components/ui/Logo";
import { getCategory } from "@/data/categories";

/**
 * Art-directed product cover: a monochrome photograph framed like a
 * library edition (format chip, TS mark, edition line). Hovering the parent
 * `.group` brings back some colour and zooms gently.
 */
export default function ProductCover({ product, sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw", priority = false, badge, className = "aspect-[4/5]", large = false }) {
  const category = getCategory(product.category);
  const year = (product.createdAt || "").slice(0, 4);
  return (
    <div className={`grain relative overflow-hidden bg-bg-3 ${className}`}>
      <Image
        src={product.image}
        alt={`${product.title} — ${product.format} cover`}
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
