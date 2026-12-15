import Link from "next/link";
import { ArrowUpRight, Gift } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { productHref } from "@/lib/productUtils";

/** Inverted, accent-led panel so the free library reads as its own space. */
export default function FreeGiftsPreview({ gifts }) {
  return (
    <section className="container-x py-12 sm:py-16" aria-labelledby="gifts-heading">
      <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-accent text-on-accent">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_left,black,transparent_75%)]"
          aria-hidden="true"
        />
        <LogoMark className="pointer-events-none absolute -bottom-24 -right-16 h-[28rem] w-[28rem] text-black/[0.07]" framed={false} accent={false} strokeWidth={1.2} />

        <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-black/10 px-3 py-1.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em]">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" /> Free Gifts
            </p>
            <h2 id="gifts-heading" className="text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Good Things Should Be Shared.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-black/70">
              Explore free guides, useful resources, and practical learning materials created to help you get started.
            </p>
            <Button href="/gifts" size="lg" className="mt-10 !bg-[#0a0a0a] !text-white [&_.btn-icon]:!bg-white/15">
              Explore Free Gifts
            </Button>
          </div>

          <ul className="flex flex-col justify-end gap-3">
            {gifts.slice(0, 3).map((g, i) => (
              <li key={g.id}>
                <Link
                  href={productHref(g)}
                  className="group flex items-center gap-5 rounded-2xl border border-black/10 bg-white/35 p-4 backdrop-blur-sm transition-all duration-500 ease-out-expo hover:translate-x-1 hover:bg-white/60 sm:p-5"
                >
                  <span className="font-mono text-xs text-black/50">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold tracking-tight">{g.title}</span>
                    <span className="mt-0.5 block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-black/55">{g.format} · Free</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
