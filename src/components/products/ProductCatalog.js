"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import { GRID_CLASSES } from "@/components/products/ProductGrid";
import { SORT_OPTIONS, searchProducts, sortProducts } from "@/lib/productUtils";

/**
 * Filter + sort + search over a product list, synced to the URL
 * (?category=…&sort=…&q=…) so every view is shareable and indexable.
 */
export default function ProductCatalog({ products, filters, paramName = "category", searchPlaceholder = "Search products…", emptyHint }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const [, startTransition] = useTransition();

  const validFilter = (v) => (filters.some((f) => f.id === v) ? v : "all");
  const [filter, setFilter] = useState(() => validFilter(params.get(paramName)));
  const [sort, setSort] = useState(() => (SORT_OPTIONS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "featured"));
  const [query, setQuery] = useState(() => params.get("q") || "");

  // Follow external URL changes (e.g. category links in the footer).
  useEffect(() => {
    setFilter(validFilter(params.get(paramName)));
    if (params.get("q") !== null) setQuery(params.get("q"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, paramName]);

  // Debounced URL sync.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams();
      if (filter !== "all") next.set(paramName, filter);
      if (sort !== "featured") next.set("sort", sort);
      if (query.trim()) next.set("q", query.trim());
      const qs = next.toString();
      if (qs !== params.toString()) startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, sort, query]);

  const counts = useMemo(() => {
    const c = { all: products.length };
    for (const f of filters) if (f.id !== "all") c[f.id] = products.filter((p) => p.category === f.id).length;
    return c;
  }, [products, filters]);

  const ordered = useMemo(() => {
    const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);
    const searched = searchProducts(filtered, query);
    // With a query and the default sort, keep search-relevance order.
    return query.trim() && sort === "featured" ? searched : sortProducts(searched, sort);
  }, [products, filter, sort, query]);

  const reset = () => {
    setFilter("all");
    setQuery("");
    setSort("featured");
  };

  const activeFilterLabel = filters.find((f) => f.id === filter)?.label;

  return (
    <div>
      {/* Toolbar */}
      <div className="glass sticky top-[5.5rem] z-30 -mx-1 mb-8 flex flex-col gap-3 rounded-[1.75rem] p-2 shadow-[var(--shadow)] sm:top-24 lg:flex-row lg:items-center">
        <LayoutGroup id={`filters-${paramName}`}>
          <div role="tablist" aria-label="Filter products" className="no-scrollbar -mx-0.5 flex gap-1 overflow-x-auto px-0.5 lg:flex-1">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors ${active ? "text-on-invert" : "text-fg-2 hover:text-fg"}`}
                >
                  {active && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-invert" transition={{ type: "spring", stiffness: 420, damping: 36 }} aria-hidden="true" />
                  )}
                  <span className="relative">{f.label}</span>
                  <span className={`relative font-mono text-[0.65rem] ${active ? "text-on-invert/60" : "text-muted"}`}>{counts[f.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="flex gap-2">
          <label className="relative flex h-10 flex-1 items-center lg:w-64 lg:flex-none">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-full w-full rounded-full border border-line bg-bg-2/60 pl-10 pr-9 text-sm text-fg outline-none transition placeholder:text-muted focus:border-line-strong [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-muted hover:bg-bg-3 hover:text-fg" aria-label="Clear search">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>
          <label className="relative flex h-10 items-center">
            <span className="sr-only">Sort products</span>
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" aria-hidden="true" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-full cursor-pointer appearance-none rounded-full border border-line bg-bg-2/60 pl-10 pr-9 text-sm text-fg outline-none transition hover:border-line-strong focus:border-line-strong"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id} className="bg-bg-2 text-fg">
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-muted" aria-hidden="true" />
          </label>
        </div>
      </div>

      <p className="mb-6 text-sm text-muted" aria-live="polite">
        Showing <span className="font-medium text-fg">{ordered.length}</span> {ordered.length === 1 ? "product" : "products"}
        {filter !== "all" && <> in {activeFilterLabel}</>}
        {query.trim() && <> for “{query.trim()}”</>}
      </p>

      {ordered.length === 0 ? (
        <EmptyState
          title={query.trim() ? `No results for “${query.trim()}”` : `No ${activeFilterLabel?.toLowerCase() || "products"} yet`}
          description={query.trim() ? "Try a different keyword, or browse everything in the showroom." : emptyHint || "New products are added regularly — check back soon."}
        >
          <Button variant="primary" size="sm" onClick={reset} icon={X}>
            Clear filters
          </Button>
          <Button variant="ghost" size="sm" href="/gifts">
            Browse Free Gifts
          </Button>
        </EmptyState>
      ) : (
        <motion.ul layout={!reduce} className={GRID_CLASSES}>
          <AnimatePresence mode="popLayout" initial={false}>
            {ordered.map((p) => (
              <motion.li
                key={p.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
