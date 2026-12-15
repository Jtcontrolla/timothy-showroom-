/**
 * Central site configuration.
 * Fill in the empty strings when the real links are ready — every component
 * reads from here, so nothing else needs to change.
 * An empty URL renders as a clearly-marked "coming soon" state, never a dead link.
 */
export const siteConfig = {
  name: "Timothy Showroom",
  shortName: "Timothy Showroom",
  logo: "TS",
  tagline: "Knowledge. Tools. Skills. All in One Place.",
  description:
    "Explore practical digital products, AI resources, short courses, PDF guides, and e-books at Timothy Showroom.",
  footerDescription:
    "Your destination for practical digital products, short courses, guides, and resources.",

  // Production URL — used for canonical URLs, sitemap and Open Graph.
  // Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://yourdomain.com).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  // Shown as the author on product pages and structured data.
  author: "Timothy",

  // X/Twitter handle for card metadata, e.g. "@yourhandle". Leave empty until confirmed.
  twitterHandle: "",

  socialLinks: {
    x: "",
    linkedin: "",
    instagram: "",
    whatsapp: "", // e.g. https://wa.me/234XXXXXXXXXX
    facebook: "",
    tiktok: "",
    medium: "", // Medium profile or publication URL
  },

  // Optional: Medium RSS feed (e.g. https://medium.com/feed/@yourusername).
  // When set, the Blog page pulls your latest articles automatically.
  mediumFeedUrl: "",

  navigation: [
    { label: "Home", href: "/" },
    { label: "All Products", href: "/products" },
    { label: "Short Courses", href: "/short-courses" },
    { label: "Guides & E-books", href: "/guides" },
    { label: "Free Gifts", href: "/gifts" },
    { label: "Blog", href: "/blog" },
  ],
};

export const socialPlatforms = [
  { key: "x", label: "X (Twitter)" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "facebook", label: "Facebook" },
  { key: "tiktok", label: "TikTok" },
];
