"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      onClick={toTop}
      className="group inline-flex items-center gap-3 rounded-full border border-line py-2 pl-4 pr-2 text-sm text-fg-2 transition hover:border-line-strong hover:text-fg active:scale-95"
    >
      Back to top
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-invert text-on-invert transition-transform duration-300 group-hover:-translate-y-1">
        <ArrowUp className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
