import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import ProductCatalog from "@/components/products/ProductCatalog";
import ProductGrid from "@/components/products/ProductGrid";
import FinalCTA from "@/components/home/FinalCTA";
import JsonLd from "@/components/ui/JsonLd";
import { getPaidProducts } from "@/lib/productUtils";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Guides & E-books",
  description: "Practical PDF guides, tutorials, e-books and AI prompt resources — actionable knowledge you can apply immediately.",
  path: "/guides",
});

const TYPES = ["pdf-guide", "ebook", "ai-resource"];
const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "pdf-guide", label: "PDF Guides" },
  { id: "ebook", label: "E-books" },
  { id: "ai-resource", label: "AI Prompt Resources" },
];

export default function GuidesPage() {
  const products = getPaidProducts().filter((p) => TYPES.includes(p.category));
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides & E-books", path: "/guides" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Read, apply, build"
        title="Guides & E-books"
        description="Downloadable guides, tutorials, e-books and AI prompt resources — practical, actionable knowledge you can put to work straight away."
        breadcrumbs={crumbs}
      />
      <section className="container-x" aria-label="Guides and e-books">
        <Suspense fallback={<ProductGrid products={products} />}>
          <ProductCatalog
            products={products}
            filters={FILTERS}
            paramName="type"
            searchPlaceholder="Search guides & e-books…"
            emptyHint="New prompt packs and resources are on the way. Meanwhile, grab the free prompt collection."
          />
        </Suspense>
      </section>
      <FinalCTA />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
