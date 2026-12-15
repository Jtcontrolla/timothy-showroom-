import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import ProductCatalog from "@/components/products/ProductCatalog";
import ProductGrid from "@/components/products/ProductGrid";
import ComingSoonStrip from "@/components/products/ComingSoonStrip";
import FinalCTA from "@/components/home/FinalCTA";
import JsonLd from "@/components/ui/JsonLd";
import { categories } from "@/data/categories";
import { getComingSoonProducts, getPaidProducts } from "@/lib/productUtils";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "All Products",
  description: "Discover practical digital products, short courses, guides, and resources created to help you learn and build.",
  path: "/products",
});

const FILTERS = [{ id: "all", label: "All Products" }, ...categories.map((c) => ({ id: c.id, label: c.label }))];

export default function ProductsPage() {
  const products = getPaidProducts();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/products" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="The full collection"
        title="Explore the Showroom"
        description="Discover practical digital products, short courses, guides, and resources created to help you learn and build."
        breadcrumbs={crumbs}
      />
      <section className="container-x" aria-label="Products">
        {/* The static grid is the no-JS / pre-hydration fallback for the interactive catalogue. */}
        <Suspense fallback={<ProductGrid products={products} />}>
          <ProductCatalog
            products={products}
            filters={FILTERS}
            searchPlaceholder="Search the showroom…"
            emptyHint="Products in this category are being prepared. In the meantime, explore the free gifts."
          />
        </Suspense>
      </section>
      <div className="mt-16">
        <ComingSoonStrip products={getComingSoonProducts()} />
      </div>
      <FinalCTA title="Start with something free." description="Not sure where to begin? The free library is a great first step." cta="Explore Free Gifts" href="/gifts" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
