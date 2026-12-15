import { siteConfig } from "@/data/siteConfig";
import { getCategory } from "@/data/categories";
import { isValidCheckoutUrl } from "@/lib/productUtils";

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Builds page metadata with canonical URL, Open Graph and X card. */
export function buildMetadata({ title, description = siteConfig.description, path = "/", image, type = "website" } = {}) {
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title || siteConfig.name }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description,
      url: path,
      siteName: siteConfig.name,
      type,
      locale: "en_NG",
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description,
      ...(siteConfig.twitterHandle && { creator: siteConfig.twitterHandle, site: siteConfig.twitterHandle }),
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}

export function productJsonLd(product) {
  const data = {
    "@context": "https://schema.org",
    "@type": product.category === "short-course" ? "Course" : "Product",
    name: product.title,
    description: product.description,
    image: absoluteUrl(product.image),
    url: absoluteUrl(`/products/${product.slug}`),
    category: getCategory(product.category)?.singular,
    brand: { "@type": "Brand", name: siteConfig.name },
  };
  if (product.category === "short-course") {
    delete data.brand;
    data.provider = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  }
  // Only advertise an offer when it is actually purchasable (or genuinely free).
  const offerUrl = product.isFree ? product.downloadUrl || product.externalUrl : isValidCheckoutUrl(product.selarUrl) && product.selarUrl;
  if (offerUrl) {
    data.offers = {
      "@type": "Offer",
      price: product.isFree ? 0 : product.price,
      priceCurrency: product.currency || "NGN",
      availability: "https://schema.org/InStock",
      url: product.isFree ? absoluteUrl(`/products/${product.slug}`) : product.selarUrl,
      ...(product.category === "short-course" && { category: product.isFree ? "Free" : "Paid" }),
    };
  }
  return data;
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
