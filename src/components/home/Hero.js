"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Gift } from "lucide-react";
import Button from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADLINE = ["Knowledge.", "Tools.", "Skills."];

export default function Hero({ stack, stats }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: document.documentElement.dataset.intro === "seen" ? 0.05 : 1.05 });
        tl.from("[data-hero-line] > span", { yPercent: 110, duration: 1.2, stagger: 0.09 })
          .from("[data-hero-fade]", { autoAlpha: 0, y: 18, duration: 1, stagger: 0.08 }, "-=0.85")
          .from("[data-hero-card]", { autoAlpha: 0, y: 80, rotate: (i) => [-24, 6, 24][i] || 0, duration: 1.4, stagger: 0.1 }, "-=1.1");
        root.current.setAttribute("data-ready", "");

        // Scroll parallax on the cover stack + background mark (desktop only).
        if (!window.matchMedia("(min-width: 1024px)").matches) return;
        gsap.to("[data-hero-stack]", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-bg]", {
          yPercent: 25,
          rotate: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => root.current.setAttribute("data-ready", ""));
      return () => mm.revert();
    },
    { scope: root }
  );

  // Pointer tilt for the cover stack (desktop only).
  const onMove = (e) => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to("[data-hero-tilt]", { rotateY: x * 10, rotateX: -y * 10, duration: 0.8, ease: "power3.out" });
  };
  const onLeave = () => gsap.to("[data-hero-tilt]", { rotateY: 0, rotateX: 0, duration: 1, ease: "power3.out" });

  return (
    <section ref={root} data-hero="" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40 lg:min-h-[100svh] lg:pt-44">
      {/* Background */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,black,transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" aria-hidden="true" />
      <div data-hero-bg className="pointer-events-none absolute -right-24 top-24 hidden text-fg/[0.035] lg:block" aria-hidden="true">
        <LogoMark className="h-[44rem] w-[44rem]" framed={false} accent={false} strokeWidth={0.6} />
      </div>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p data-hero-fade className="glass mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm text-fg-2">
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-on-accent">New</span>
            The Timothy Showroom is open
          </p>

          <h1 className="text-[clamp(2.75rem,8.4vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
            {HEADLINE.map((w) => (
              <span key={w} data-hero-line className="block overflow-hidden pb-[0.06em]">
                <span className="block">{w}</span>
              </span>
            ))}
            <span data-hero-line className="block overflow-hidden pb-[0.08em]">
              <span className="block text-muted">
                All in <span className="relative inline-block text-fg">One Place<span className="absolute -right-[0.22em] bottom-[0.18em] h-[0.14em] w-[0.14em] bg-accent" aria-hidden="true" /></span>
              </span>
            </span>
          </h1>

          <p data-hero-fade className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
            Explore practical guides, digital resources, and short courses designed to help you learn, build, and do more with technology.
          </p>

          <div data-hero-fade className="mt-10 flex flex-col gap-3 min-[420px]:flex-row">
            <Button href="/products" size="lg">
              Explore Showroom
            </Button>
            <Button href="/gifts" size="lg" variant="ghost" icon={Gift}>
              Explore Free Gifts
            </Button>
          </div>

          <dl data-hero-fade className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="eyebrow">{s.label}</dt>
                <dd className="mt-1.5 text-2xl font-semibold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Floating cover stack */}
        <div className="relative lg:col-span-5" onPointerMove={onMove} onPointerLeave={onLeave}>
          <div data-hero-stack className="relative mx-auto aspect-[4/5] w-[min(78vw,26rem)] [perspective:1200px]">
            <div data-hero-tilt className="absolute inset-0 [transform-style:preserve-3d]">
              {stack.map((p, i) => (
                <div
                  key={p.id}
                  data-hero-card
                  className={`glass absolute overflow-hidden rounded-[1.75rem] p-1.5 shadow-[var(--shadow-hover)] ${
                    ["left-[-14%] top-[8%] w-[62%]", "left-[19%] top-0 z-10 w-[68%]", "right-[-12%] top-[14%] w-[58%]"][i]
                  }`}
                  style={{ transform: `translateZ(${[0, 60, 20][i]}px) rotate(${[-10, 0, 11][i]}deg)` }}
                >
                  <div className="grain relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      priority={i === 1}
                      sizes="(min-width: 1024px) 18rem, 55vw"
                      className="object-cover grayscale contrast-[1.08]"
                      style={{ objectPosition: p.imagePosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      {p.format}
                    </span>
                    <p className="absolute inset-x-3 bottom-3 text-sm font-semibold leading-tight tracking-tight text-white">{p.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
