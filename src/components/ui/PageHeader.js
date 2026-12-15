import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function PageHeader({ eyebrow, title, description, breadcrumbs = [], children, aside }) {
  return (
    <header className="relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_0%,black,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-48 left-0 h-[30rem] w-[50rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" aria-hidden="true" />
      <div className="container-x relative">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {breadcrumbs.map((b, i) => (
                <li key={b.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  {i < breadcrumbs.length - 1 ? (
                    <Link href={b.path} className="transition hover:text-fg">
                      {b.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-fg-2">
                      {b.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal stagger className="max-w-3xl">
            {eyebrow && (
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span className="h-px w-6 bg-accent-ink/70" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h1 className="text-balance text-[clamp(2.5rem,6.5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.05em]">{title}</h1>
            {description && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">{description}</p>}
            {children}
          </Reveal>
          {aside && <Reveal delay={0.2}>{aside}</Reveal>}
        </div>
      </div>
    </header>
  );
}
