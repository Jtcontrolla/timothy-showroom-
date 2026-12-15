import { Gift, Heart, Infinity as InfinityIcon, Lock } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import GiftCard from "@/components/products/GiftCard";
import EmptyState from "@/components/ui/EmptyState";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/home/FinalCTA";
import JsonLd from "@/components/ui/JsonLd";
import { getFreeProducts } from "@/lib/productUtils";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Gifts",
  description: "Useful knowledge, resources, and tools to help you learn, explore, and create. Completely free.",
  path: "/gifts",
});

const PROMISES = [
  { icon: Heart, label: "Completely free" },
  { icon: Lock, label: "No payment required" },
  { icon: InfinityIcon, label: "Yours to keep" },
];

export default function GiftsPage() {
  const gifts = getFreeProducts();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Free Gifts", path: "/gifts" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="The free library"
        title={
          <>
            Free Gifts<span className="text-accent-ink">.</span>
          </>
        }
        description="Useful knowledge, resources, and tools to help you learn, explore, and create. Completely free."
        breadcrumbs={crumbs}
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {PROMISES.map((p) => (
            <li key={p.label} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-fg-2">
              <p.icon className="h-4 w-4 text-accent-ink" aria-hidden="true" />
              {p.label}
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="container-x" aria-label="Free resources">
        {gifts.length ? (
          <Reveal stagger className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {gifts.map((g) => (
              <GiftCard key={g.id} product={g} />
            ))}
          </Reveal>
        ) : (
          <EmptyState icon={Gift} title="New gifts are being wrapped" description="Free resources will appear here soon." />
        )}
      </section>

      <FinalCTA title="Ready to go deeper?" description="When you're ready for more, the showroom has courses, guides and e-books waiting." cta="Explore the Showroom" href="/products" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
