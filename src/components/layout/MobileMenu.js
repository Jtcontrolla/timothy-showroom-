"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SocialIcons from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/siteConfig";

export default function MobileMenu({ open, onClose, activeHref, onSearch }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      // Keep focus inside the dialog.
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll("a[href], button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => panelRef.current?.querySelector("nav a")?.focus(), 80);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col bg-bg/95 backdrop-blur-2xl lg:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
          <div className="container-x relative flex h-[5.5rem] items-center justify-between sm:h-28">
            <Logo onClick={onClose} />
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-invert text-on-invert active:scale-90"
                aria-label="Close menu"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>

          <div className="container-x relative flex flex-1 flex-col overflow-y-auto pb-8">
            <button
              type="button"
              onClick={() => {
                onClose();
                setTimeout(onSearch, 250);
              }}
              className="glass mt-2 flex h-14 w-full items-center gap-3 rounded-2xl px-4 text-left text-muted"
            >
              <Search className="h-5 w-5" />
              Search the showroom
            </button>

            <nav aria-label="Mobile" className="mt-8">
              <ul className="space-y-1">
                {siteConfig.navigation.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={activeHref === item.href ? "page" : undefined}
                      className="group flex items-center justify-between border-b border-line py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-muted">0{i + 1}</span>
                        <span className={`text-3xl font-semibold tracking-[-0.03em] sm:text-4xl ${activeHref === item.href ? "text-fg" : "text-fg-2"}`}>
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-6 w-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${activeHref === item.href ? "text-accent-ink" : "text-muted"}`}
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto pt-10"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="eyebrow mb-4">Follow along</p>
              <SocialIcons />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
