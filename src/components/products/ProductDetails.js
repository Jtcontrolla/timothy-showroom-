import Link from "next/link";
import { ArrowLeft, BookOpen, Check, ChevronRight, Clock, FileText, Gauge, Layers, ShieldCheck, Tag, User } from "lucide-react";
import ProductCover from "@/components/products/ProductCover";
import ProductAction from "@/components/products/ProductAction";
import Reveal from "@/components/ui/Reveal";
import { getCategory } from "@/data/categories";
import { formatDate, formatPrice, getProductAction } from "@/lib/productUtils";

function List({ title, items, icon: Icon = Check }) {
  if (!items?.length) return null;
  return (
    <section className="border-t border-line py-10">
      <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 rounded-2xl border border-line bg-bg-2 p-4 text-fg-2">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
              <Icon className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Layout adapts to the product type: courses, guides, e-books and free resources. */
export default function ProductDetails({ product, breadcrumbs }) {
  const category = getCategory(product.category);
  const action = getProductAction(product);
  const type = product.isFree ? "free" : product.category;

  const facts = [
    { icon: Layers, label: "Category", value: category?.singular },
    product.format !== category?.singular && { icon: FileText, label: "Format", value: product.format },
    product.duration && { icon: Clock, label: "Duration", value: product.duration },
    product.learningFormat && { icon: BookOpen, label: "Learning format", value: product.learningFormat },
    product.level && { icon: Gauge, label: "Level", value: product.level },
    product.fileFormat && { icon: FileText, label: "File format", value: product.fileFormat },
    product.pageCount && { icon: BookOpen, label: "Pages", value: product.pageCount },
    product.author && { icon: User, label: "Author", value: product.author },
    product.publishedOn && { icon: Clock, label: "Published", value: formatDate(product.publishedOn) },
  ].filter(Boolean);

  const sections =
    type === "short-course"
      ? [
          ["What you will learn", product.whatYouWillLearn],
          ["Who this course is for", product.whoIsItFor],
          ["Requirements", product.requirements],
        ]
      : type === "pdf-guide"
        ? [
            ["What this guide covers", product.covers],
            ["What you will learn", product.whatYouWillLearn],
            ["Who it is for", product.whoIsItFor],
          ]
        : type === "ebook"
          ? [
              ["Key topics", product.keyTopics],
              ["Who it is for", product.whoIsItFor],
            ]
          : [
              ["What's inside", product.covers || product.keyTopics],
              ["What you will learn", product.whatYouWillLearn],
              ["Who it is for", product.whoIsItFor],
            ];

  const overviewTitle = type === "short-course" ? "About this course" : type === "ebook" ? "Overview" : type === "free" ? "About this resource" : "About this guide";
  const backHref = product.isFree ? "/gifts" : category?.href || "/products";
  const backLabel = product.isFree ? "Free Gifts" : category?.label || "All Products";

  return (
    <div className="container-x pt-28 sm:pt-36">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center justify-between gap-4">
        <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-muted">
          {breadcrumbs.map((b, i) => (
            <li key={b.path} className="flex min-w-0 items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              {i < breadcrumbs.length - 1 ? (
                <Link href={b.path} className="transition hover:text-fg">
                  {b.name}
                </Link>
              ) : (
                <span aria-current="page" className="truncate text-fg-2">
                  {b.name}
                </span>
              )}
            </li>
          ))}
        </ol>
        <Link href={backHref} className="group hidden shrink-0 items-center gap-2 text-sm text-muted transition hover:text-fg sm:inline-flex">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          {backLabel}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Cover */}
        <Reveal className="lg:col-span-5">
          <div className="group lg:sticky lg:top-28">
            <div className="glass rounded-[2rem] p-2 shadow-[var(--shadow-hover)]">
              <ProductCover product={product} priority large sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] rounded-[1.6rem]" />
            </div>
          </div>
        </Reveal>

        {/* Details */}
        <div className="lg:col-span-7">
          <Reveal stagger>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-6 bg-accent-ink/70" aria-hidden="true" />
              {product.isFree ? "Free Gift" : category?.singular}
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">{product.title}</h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted sm:text-xl">{product.description}</p>
          </Reveal>

          {/* Purchase panel */}
          <Reveal className="glass mt-10 rounded-[1.75rem] p-5 sm:p-7" delay={0.15}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{product.isFree ? "Price" : "One-time price"}</p>
                <p className="mt-2 text-4xl font-semibold tracking-[-0.03em]">
                  {product.isFree ? <span className="text-accent-ink">Free</span> : formatPrice(product)}
                </p>
              </div>
              {action.kind === "buy" && (
                <p className="flex items-center gap-2 text-sm text-muted">
                  <ShieldCheck className="h-4 w-4 text-accent-ink" aria-hidden="true" /> Secure checkout on Selar
                </p>
              )}
            </div>
            <div className="mt-6">
              <ProductAction product={product} />
            </div>
            {action.kind === "buy" && <p className="mt-4 text-center text-xs text-muted">You’ll complete payment on Selar, which delivers your product right after purchase.</p>}
            {action.kind === "external" && <p className="mt-4 text-center text-xs text-muted">Opens the resource in a new tab.</p>}
          </Reveal>

          {/* Facts */}
          <Reveal as="dl" stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-bg-2 p-4">
                <dt className="flex items-center gap-2 text-xs text-muted">
                  <f.icon className="h-3.5 w-3.5" aria-hidden="true" /> {f.label}
                </dt>
                <dd className="mt-2 font-medium leading-snug">{f.value}</dd>
              </div>
            ))}
          </Reveal>

          {/* Content */}
          <div className="mt-14">
            {product.longDescription && (
              <section className="py-10">
                <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{overviewTitle}</h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-fg-2">{product.longDescription}</p>
              </section>
            )}
            {sections.map(([title, items]) => (
              <List key={title} title={title} items={items} />
            ))}
            {product.tags?.length > 0 && (
              <section className="border-t border-line py-10">
                <h2 className="sr-only">Tags</h2>
                <ul className="flex flex-wrap gap-2">
                  {product.tags.map((t) => (
                    <li key={t}>
                      <Link
                        href={`/products?q=${encodeURIComponent(t)}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-fg-2 transition hover:border-line-strong hover:text-fg"
                      >
                        <Tag className="h-3.5 w-3.5 text-muted" aria-hidden="true" /> {t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Sticky mobile purchase bar */}
      <div className="glass-strong fixed inset-x-3 bottom-3 z-40 flex items-center gap-4 rounded-full p-2 pl-5 shadow-[var(--shadow-hover)] lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">{product.title}</p>
          <p className="font-semibold">{formatPrice(product)}</p>
        </div>
        <div className="w-44 shrink-0">
          <ProductAction product={product} size="sm" showNote={false} />
        </div>
      </div>
    </div>
  );
}
