"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { searchProducts, thumbClass } from "@/lib/productUtils";

const SUGGESTIONS = ["AI", "Prompts", "Web Development", "Vibe Coding", "Cybersecurity", "Video", "Free"];

export default function SearchOverlay({ open, onClose, items }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    // "free" is a meaningful keyword even though it isn't in product text.
    const q = query.trim().toLowerCase();
    if (q === "free") return items.filter((i) => i.isFree);
    return searchProducts(items, query);
  }, [items, query]);

  const shown = query.trim() ? results.slice(0, 8) : items.filter((i) => !i.isFree).slice(0, 4);

  useEffect(() => {
    if (!open) return;
    setActive(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item) => {
    if (!item) return;
    onClose();
    setQuery("");
    router.push(`/products/${item.slug}`);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, shown.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (shown[active]) go(shown[active]);
      else if (query.trim()) {
        onClose();
        router.push(`/products?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-[9vh] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          onKeyDown={onKeyDown}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
          <motion.div
            className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-3xl shadow-[var(--shadow-hover)]"
            initial={reduce ? false : { y: -16, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: -10, scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, guides, e-books, prompts…"
                className="h-16 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted"
                aria-label="Search products"
                aria-controls="search-results"
                aria-activedescendant={shown[active] ? `search-option-${shown[active].id}` : undefined}
                role="combobox"
                aria-expanded="true"
                autoComplete="off"
                spellCheck="false"
              />
              <button
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-bg-3 hover:text-fg"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-3" ref={listRef}>
              {!query.trim() && (
                <div className="px-2 pb-3 pt-2">
                  <p className="eyebrow mb-3">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg-2 transition hover:border-line-strong hover:bg-bg-3 hover:text-fg active:scale-95"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between px-2 pb-2 pt-2">
                <p className="eyebrow" aria-live="polite">
                  {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Latest in the showroom"}
                </p>
              </div>

              {query.trim() && results.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-lg font-medium">Nothing matches “{query}”.</p>
                  <p className="mt-2 text-sm text-muted">Try a broader word like “AI”, “guide” or “course”.</p>
                </div>
              ) : (
                <ul id="search-results" role="listbox" className="space-y-1">
                  {shown.map((item, i) => (
                    <li key={item.id} role="option" id={`search-option-${item.id}`} aria-selected={i === active} data-index={i}>
                      <button
                        onClick={() => go(item)}
                        onMouseMove={() => setActive(i)}
                        className={`group flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition-colors ${i === active ? "bg-bg-3" : ""}`}
                      >
                        <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-bg-3">
                          <Image src={item.image} alt="" fill sizes="48px" className={thumbClass(item)} style={{ objectPosition: item.imagePosition }} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-fg">{item.title}</span>
                          <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                            <span className="font-mono uppercase tracking-wider">{item.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.price}</span>
                          </span>
                        </span>
                        {i === active ? (
                          <CornerDownLeft className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4 shrink-0 text-muted opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="hidden items-center justify-between border-t border-line px-5 py-3 text-xs text-muted sm:flex">
              <span className="flex items-center gap-3">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> to navigate <Kbd>↵</Kbd> to open
              </span>
              <span>
                <Kbd>Esc</Kbd> to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Kbd({ children }) {
  return <kbd className="rounded-md border border-line bg-bg-3 px-1.5 py-0.5 font-mono text-[0.7rem] text-fg-2">{children}</kbd>;
}
