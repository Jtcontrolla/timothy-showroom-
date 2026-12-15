"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CategoryIcon from "@/components/ui/CategoryIcon";
import Reveal from "@/components/ui/Reveal";

/** Category tiles with a pointer-following spotlight and animated icons. */
export default function Categories({ categories }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {categories.map((c, i) => (
        <Link
          key={c.id}
          href={c.href}
          onPointerMove={onMove}
          className={`group relative flex min-h-[15rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-bg-2 p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow-hover)] sm:p-7 ${
            i < 2 ? "lg:col-span-3" : "lg:col-span-2"
          }`}
        >
          <span
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--glow), transparent 60%)" }}
            aria-hidden="true"
          />
          <div className="relative flex items-start justify-between">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-bg text-fg transition-all duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              <CategoryIcon name={c.icon} className="h-6 w-6" />
            </span>
            <span className="font-mono text-xs text-muted">0{i + 1}</span>
          </div>
          <div className="relative mt-auto pt-10">
            <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{c.label}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{c.description}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="eyebrow">{c.count > 0 ? `${c.count} ${c.count === 1 ? "product" : "products"}` : "Launching soon"}</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-fg group-hover:bg-invert group-hover:text-on-invert">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </Reveal>
  );
}
