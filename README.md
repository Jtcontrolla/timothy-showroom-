# Timothy Showroom

A digital product showroom: discover courses, guides, e-books, AI resources and free gifts, then buy on Selar.

**Stack:** Next.js 16 (App Router, JavaScript) · React 19 · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lucide.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Everyday tasks

### Add a product
1. Put the cover photo in `/assets` and run `npm run optimize-images`
   (creates `/public/assets/covers/<name>.webp`), or drop a ready `.webp` straight into `/public/assets/covers`.
2. Add an entry to **`src/data/products.js`** — the header comment documents every field.
3. Paste the product's Selar link into `selarUrl`.

The product then shows up automatically in All Products, its category page, search, related products, the sitemap and structured data. No component edits needed.

| Situation | What visitors see |
| --- | --- |
| `status: "published"` + valid `selarUrl` | Buy button → that exact Selar page (same tab) |
| `status: "published"` + empty `selarUrl` | Disabled **Coming Soon** button |
| `status: "coming-soon"` | Only in "On the way" teasers |
| `status: "draft"` | Hidden everywhere |
| `isFree: true` + `downloadUrl: "/downloads/x.pdf"` | Direct download (put the file in `/public/downloads`) |
| `isFree: true` + `externalUrl` | Opens the resource in a new tab |
| `isFree: true`, neither URL | Disabled **Coming Soon** |

Only `https://` links on `selar.com` / `selar.co` are accepted as checkout links.

### Social links, Medium, domain
Edit **`src/data/siteConfig.js`**:
- `socialLinks` — X, LinkedIn, Instagram, WhatsApp (`https://wa.me/234…`), Facebook, TikTok, Medium. Empty ones show as muted "coming soon" icons.
- `mediumFeedUrl` — e.g. `https://medium.com/feed/@yourname` to pull articles automatically (refreshed hourly). Or add articles by hand in `src/data/blogPosts.js`.
- Set the `NEXT_PUBLIC_SITE_URL` environment variable on your host (e.g. `https://yourdomain.com`) so canonical URLs, the sitemap and Open Graph links are correct.

## Structure

```
src/
  app/                 routes: /, /products, /products/[slug], /short-courses, /guides,
                       /gifts, /blog, /privacy, /terms + sitemap, robots, OG images, icon
  components/
    layout/            Navbar, MobileMenu, Footer
    home/              Hero, FeaturedProducts, Categories, NewReleases, PopularProducts,
                       FreeGiftsPreview, BlogPreview, FinalCTA
    products/          ProductCard, ProductCover, ProductGrid, ProductCatalog (filter/sort/search),
                       ProductDetails, ProductAction (Selar/download logic), GiftCard, …
    ui/                Button, Logo (TS monogram), ThemeToggle, SearchOverlay, Reveal, …
    providers/         ThemeProvider (no-flash theme), SearchProvider (⌘K / "/")
  data/                products, categories, siteConfig, blogPosts
  lib/                 productUtils, seo, blog (Medium RSS), ogImage
```
