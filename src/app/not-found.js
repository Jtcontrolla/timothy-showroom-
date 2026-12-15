import Button from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-x relative flex min-h-[80svh] flex-col items-center justify-center pt-28 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_65%)]" aria-hidden="true" />
      <LogoMark className="relative h-16 w-16 text-fg" />
      <p className="eyebrow relative mt-10">Error 404</p>
      <h1 className="relative mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">This shelf is empty.</h1>
      <p className="relative mt-5 max-w-md text-lg text-muted">The page you’re looking for has moved, or never existed. The rest of the showroom is right this way.</p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <Button href="/products">Explore Showroom</Button>
        <Button href="/" variant="ghost">
          Back home
        </Button>
      </div>
    </section>
  );
}
