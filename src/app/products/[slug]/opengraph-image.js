import { OG_SIZE, renderOgImage } from "@/lib/ogImage";
import { getProductBySlug, getPublishedProducts, formatPrice } from "@/lib/productUtils";

export const alt = "Timothy Showroom product";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPublishedProducts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return renderOgImage({ title: "Timothy Showroom" });
  return renderOgImage({ eyebrow: product.format, title: product.title, footer: `${formatPrice(product).replace("₦", "NGN ")} · Timothy Showroom` });
}
