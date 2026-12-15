import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/products/ProductGrid";
import Button from "@/components/ui/Button";

export default function RelatedProducts({ products, isFree }) {
  if (!products.length) return null;
  return (
    <section className="container-x py-20 sm:py-28" aria-labelledby="related-heading">
      <SectionHeading
        eyebrow="Keep exploring"
        title={<span id="related-heading">{isFree ? "More free gifts" : "You might also like"}</span>}
        action={
          <Button href={isFree ? "/gifts" : "/products"} variant="outline" size="sm">
            {isFree ? "All free gifts" : "View all products"}
          </Button>
        }
      />
      <ProductGrid products={products} />
    </section>
  );
}
