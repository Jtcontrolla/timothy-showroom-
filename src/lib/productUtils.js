import { products } from "@/data/products";
import { categories, getCategory } from "@/data/categories";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ── Formatting ─────────────────────────────────────────────────────────── */

// Deterministic formatter (identical on server and client → no hydration mismatch).
export function formatPrice(product) {
  if (product.isFree || !product.price) return "Free";
  const symbol = (product.currency || "NGN") === "NGN" ? "₦" : `${product.currency} `;
  return symbol + String(Math.round(product.price)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m) return "";
  return d ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${y}`;
}

/* ── Collections ────────────────────────────────────────────────────────── */

export const isPublished = (p) => p.status === "published";
const byNewest = (a, b) => (b.createdAt || "").localeCompare(a.createdAt || "");

/** Every published product, paid and free. */
export function getPublishedProducts() {
  return products.filter(isPublished).sort(byNewest);
}

/** Paid, published products — the main showroom collection. */
export function getPaidProducts() {
  return getPublishedProducts().filter((p) => !p.isFree);
}

export function getFreeProducts() {
  return getPublishedProducts().filter((p) => p.isFree);
}

export function getComingSoonProducts() {
  return products.filter((p) => p.status === "coming-soon").sort(byNewest);
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug && isPublished(p)) || null;
}

export function getProductsByCategory(categoryId, { includeFree = false } = {}) {
  return (includeFree ? getPublishedProducts() : getPaidProducts()).filter((p) => p.category === categoryId);
}

export function getFeaturedProducts(limit = 4) {
  return getPaidProducts().filter((p) => p.featured).slice(0, limit);
}

export function getPopularProducts(limit = 4) {
  return getPaidProducts().filter((p) => p.popular).slice(0, limit);
}

export function getNewReleases(limit = 4) {
  return getPaidProducts().slice(0, limit);
}

export function getCategoriesWithCounts() {
  const paid = getPaidProducts();
  return categories.map((c) => ({ ...c, count: paid.filter((p) => p.category === c.id).length }));
}

/** Related products: same category first, then shared tags. */
export function getRelatedProducts(product, limit = 3) {
  const pool = getPublishedProducts().filter((p) => p.id !== product.id && p.isFree === product.isFree);
  const tags = new Set(product.tags || []);
  return pool
    .map((p) => ({
      p,
      score: (p.category === product.category ? 3 : 0) + (p.tags || []).filter((t) => tags.has(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || byNewest(a.p, b.p))
    .slice(0, limit)
    .map((x) => x.p);
}

/* ── Sorting & search ───────────────────────────────────────────────────── */

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export function sortProducts(list, sortId) {
  const arr = [...list];
  switch (sortId) {
    case "newest":
      return arr.sort(byNewest);
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price || byNewest(a, b));
    case "price-desc":
      return arr.sort((a, b) => b.price - a.price || byNewest(a, b));
    default:
      return arr.sort(
        (a, b) =>
          Number(!!b.featured) - Number(!!a.featured) ||
          Number(!!b.popular) - Number(!!a.popular) ||
          byNewest(a, b)
      );
  }
}

function haystack(p) {
  const cat = getCategory(p.category);
  return [p.title, p.description, p.shortDescription, p.format, cat?.label, cat?.singular, ...(p.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

/** Every word in the query must match somewhere; title matches rank higher. */
export function searchProducts(list, query) {
  const terms = (query || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list
    .map((p) => {
      const hay = haystack(p);
      if (!terms.every((t) => hay.includes(t))) return null;
      const title = p.title.toLowerCase();
      const score = terms.reduce((s, t) => s + (title.includes(t) ? 3 : 0) + ((p.tags || []).some((tag) => tag.toLowerCase().includes(t)) ? 1 : 0), 0);
      return { p, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

/* ── Actions (CTA resolution) ───────────────────────────────────────────── */

export function isValidCheckoutUrl(url) {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && /(^|\.)selar\.(com|co)$/i.test(u.hostname) && u.pathname.length > 1 && !/^\/example\/?$/i.test(u.pathname);
  } catch {
    return false;
  }
}

function isValidExternalUrl(url) {
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

const DEFAULT_BUY_LABELS = {
  "short-course": "Enroll Now",
  "pdf-guide": "Get This Guide",
  ebook: "Purchase E-book",
  "ai-resource": "Get Access",
  "tech-resource": "Buy Now",
};

/**
 * Resolves what the primary button on a product page should do.
 * Returns { kind, label, href?, download?, external? }
 *   kind: "buy" | "download" | "external" | "unavailable"
 */
export function getProductAction(product) {
  if (product.status === "coming-soon") {
    return { kind: "unavailable", label: "Coming Soon", note: "This product is on its way." };
  }
  if (product.isFree) {
    if (product.downloadUrl) {
      return { kind: "download", label: product.ctaLabel || "Download Resource", href: product.downloadUrl, download: product.downloadUrl.startsWith("/") };
    }
    if (product.externalUrl && isValidExternalUrl(product.externalUrl)) {
      return { kind: "external", label: product.ctaLabel || "Access Resource", href: product.externalUrl, external: true };
    }
    return { kind: "unavailable", label: "Coming Soon", note: "This free resource will be available to download shortly." };
  }
  if (isValidCheckoutUrl(product.selarUrl)) {
    return { kind: "buy", label: product.ctaLabel || DEFAULT_BUY_LABELS[product.category] || "Buy Now", href: product.selarUrl };
  }
  return { kind: "unavailable", label: "Coming Soon", note: "Checkout for this product opens soon." };
}

/** Label for the "view details" button on product cards. */
export function getCardCtaLabel(product) {
  if (product.isFree) return "View Resource";
  return getCategory(product.category)?.cta || "View Details";
}

/** True when the product image is a finished cover design (shown in full colour). */
export function hasCoverArt(product) {
  return Boolean(product?.image?.startsWith("/assets/products/"));
}

/** Classes for small square/portrait thumbnails of a product image. */
export function thumbClass(product) {
  return hasCoverArt(product) ? "object-cover" : "object-cover grayscale";
}

export function productHref(product) {
  return `/products/${product.slug}`;
}

/** Minimal, serialisable product shape for client components (search overlay etc.). */
export function toSearchItem(p) {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.shortDescription || p.description,
    category: p.category,
    categoryLabel: getCategory(p.category)?.singular || "",
    format: p.format,
    price: formatPrice(p),
    image: p.image,
    imagePosition: p.imagePosition || "50% 50%",
    tags: p.tags || [],
    isFree: !!p.isFree,
  };
}
