import ProductCard from "@/components/products/ProductCard";
import Reveal from "@/components/ui/Reveal";

export const GRID_CLASSES = "grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 sm:gap-6";

export default function ProductGrid({ products, columns, priorityCount = 0 }) {
  const cls = columns === 4 ? "grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6" : GRID_CLASSES;
  return (
    <Reveal stagger className={cls}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < priorityCount} />
      ))}
    </Reveal>
  );
}
