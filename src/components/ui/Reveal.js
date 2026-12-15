"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Dev-only handle for debugging animations from the browser console.
if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") window.__gsap = gsap;

/**
 * Scroll-triggered reveal.
 *  - default: the element fades/slides in
 *  - stagger: its direct children enter one after another
 * Respects prefers-reduced-motion (content simply appears).
 */
export default function Reveal({
  as: Tag = "div",
  stagger = false,
  y = 28,
  delay = 0,
  duration = 0.9,
  start = "top 88%",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger ? Array.from(el.children) : [el];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (stagger) gsap.set(el, { autoAlpha: 1 });
        gsap.set(targets, { autoAlpha: 0, y });
        el.setAttribute("data-ready", "");
        gsap.to(targets, {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "expo.out",
          stagger: stagger ? 0.08 : 0,
          clearProps: "transform",
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([el, ...targets], { autoAlpha: 1, y: 0 });
        el.setAttribute("data-ready", "");
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [stagger] }
  );

  return (
    <Tag ref={ref} data-reveal="" className={className} {...props}>
      {children}
    </Tag>
  );
}
