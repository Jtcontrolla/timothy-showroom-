import { CreditCard, MousePointerClick, PackageCheck } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/products/ProductGrid";
import ComingSoonStrip from "@/components/products/ComingSoonStrip";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/home/FinalCTA";
import JsonLd from "@/components/ui/JsonLd";
import { getComingSoonProducts, getProductsByCategory } from "@/lib/productUtils";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Short Courses",
  description: "Compact, practical short courses on AI-powered development, cybersecurity, video creation and more.",
  path: "/short-courses",
});

const STEPS = [
  { icon: MousePointerClick, title: "Choose a course", text: "Read the full outline, who it's for and what you'll need." },
  { icon: CreditCard, title: "Enroll securely on Selar", text: "Checkout happens on Selar — your payment details never touch this site." },
  { icon: PackageCheck, title: "Start learning", text: "Selar delivers your access and course materials straight after payment." },
];

export default function ShortCoursesPage() {
  const courses = getProductsByCategory("short-course");
  const upcoming = getComingSoonProducts().filter((p) => p.category === "short-course");
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Short Courses", path: "/short-courses" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Learn by doing"
        title="Short Courses"
        description="Compact, skill-focused programs — practical enough to apply in weeks, not semesters."
        breadcrumbs={crumbs}
        aside={
          <dl className="glass grid grid-cols-2 gap-6 rounded-3xl p-6 sm:min-w-[20rem]">
            <div>
              <dt className="eyebrow">Courses</dt>
              <dd className="mt-1.5 text-3xl font-semibold tracking-tight">{String(courses.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt className="eyebrow">Format</dt>
              <dd className="mt-1.5 text-lg font-semibold leading-tight tracking-tight">Online, self-paced</dd>
            </div>
          </dl>
        }
      />

      <section className="container-x" aria-label="Available courses">
        {courses.length ? (
          <ProductGrid products={courses} priorityCount={2} />
        ) : (
          <EmptyState title="New courses are being prepared" description="Check back soon — or start with a free gift in the meantime." />
        )}
      </section>

      <div className="mt-12">
        <ComingSoonStrip products={upcoming} title="Coming next" />
      </div>

      <section className="container-x py-20 sm:py-28" aria-labelledby="how-heading">
        <SectionHeading eyebrow="How enrollment works" title={<span id="how-heading">Simple from start to finish.</span>} />
        <Reveal as="ol" stagger className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative rounded-[1.75rem] border border-line bg-bg-2 p-7">
              <span className="font-mono text-xs text-muted">Step 0{i + 1}</span>
              <s.icon className="mt-8 h-7 w-7 text-accent-ink" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <FinalCTA title="Prefer to read first?" description="Explore practical guides and e-books you can finish in an afternoon." cta="Browse Guides & E-books" href="/guides" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
