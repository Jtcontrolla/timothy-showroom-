import { notFound } from "next/navigation";
import ProductDetails from "@/components/products/ProductDetails";
import RelatedProducts from "@/components/products/RelatedProducts";
import JsonLd from "@/components/ui/JsonLd";
import { getCategory } from "@/data/categories";
import { getProductBySlug, getPublishedProducts, getRelatedProducts } from "@/lib/productUtils";
import { breadcrumbJsonLd, buildMetadata, productJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.title,
    description: product.shortDescription || product.description,
    path: `/products/${product.slug}`,
  });
}

function crumbsFor(product) {
  const category = getCategory(product.category);
  return [
    { name: "Home", path: "/" },
    product.isFree ? { name: "Free Gifts", path: "/gifts" } : { name: category?.label || "All Products", path: category?.href?.split("?")[0] === "/products" ? "/products" : category?.href || "/products" },
    { name: product.title, path: `/products/${product.slug}` },
  ];
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const breadcrumbs = crumbsFor(product);
  return (
    <>
      <ProductDetails product={product} breadcrumbs={breadcrumbs} />
      <RelatedProducts products={getRelatedProducts(product, 3)} isFree={product.isFree} />
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      {/* Room for the sticky mobile purchase bar */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </>
  );
}
