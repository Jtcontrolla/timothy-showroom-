import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export default function FinalCTA({ title = "Your Next Skill Starts Here.", description = "Courses, guides, e-books and resources — practical knowledge for people who build.", cta = "Explore All Products", href = "/products" }) {
  return (
    <section className="container-x pt-12 sm:pt-20" aria-labelledby="final-cta-heading">
      <Reveal className="relative overflow-hidden rounded-[2.25rem] border border-line bg-bg-2 px-6 py-20 text-center sm:px-12 sm:py-28">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <LogoMark className="mx-auto mb-10 h-14 w-14 text-fg" />
          <h2 id="final-cta-heading" className="text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-lg text-muted">{description}</p>
          <Button href={href} size="lg" className="mt-10">
            {cta}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
