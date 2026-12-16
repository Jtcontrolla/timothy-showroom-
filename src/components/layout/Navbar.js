"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, Search } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import dynamic from "next/dynamic";
import { useSearch } from "@/components/providers/SearchProvider";
import { siteConfig } from "@/data/siteConfig";

// Loaded the first time the menu opens.
const MobileMenu = dynamic(() => import("@/components/layout/MobileMenu"));

export function isActivePath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { openSearch } = useSearch();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuUsed, setMenuUsed] = useState(false);
  if (menuOpen && !menuUsed) setMenuUsed(true);
  const [hovered, setHovered] = useState(null);
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // Hide while scrolling down past the hero, reveal on any upward scroll.
        setHidden(y > 480 && y > lastY.current + 4);
        if (y < lastY.current - 4 || y < 480) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  // Product pages live under /products but are not "All Products".
  const activeHref = siteConfig.navigation.find((n) => n.href !== "/" && isActivePath(pathname, n.href))?.href ?? (pathname === "/" ? "/" : null);

  return (
    <>
      <a href="#main" className="sr-only z-[90] rounded-full bg-invert px-4 py-2 text-on-invert focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo ${hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0"}`}
      >
        <div className={`container-x transition-[padding] duration-500 ease-out-expo ${scrolled ? "pt-3" : "pt-4 sm:pt-6"}`}>
          <nav
            aria-label="Main"
            className={`flex h-16 items-center justify-between gap-4 rounded-full pl-4 pr-2 transition-all duration-500 ease-out-expo sm:pl-5 ${
              scrolled ? "glass-strong shadow-[var(--shadow)]" : "border border-transparent bg-transparent"
            }`}
          >
            <Logo />

            <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
              {siteConfig.navigation.map((item) => {
                const active = activeHref === item.href;
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHovered(item.href)}
                      aria-current={active ? "page" : undefined}
                      className={`relative z-10 block rounded-full px-3.5 py-2 text-[0.875rem] transition-colors duration-300 xl:px-4 ${
                        active ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-bg-3"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                      />
                    )}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={openSearch}
                className="group inline-flex h-10 items-center gap-2 rounded-full px-3 text-fg-2 transition hover:bg-bg-3 hover:text-fg active:scale-95 sm:border sm:border-line sm:pl-3.5 sm:pr-2"
                aria-label="Search products"
              >
                <Search className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
                <span className="hidden text-sm text-muted sm:inline">Search</span>
                <kbd className="hidden rounded-md border border-line bg-bg-3 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted md:inline">⌘K</kbd>
              </button>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-invert text-on-invert transition active:scale-90 lg:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="h-[18px] w-[18px]" />
              </button>
            </div>
          </nav>
        </div>
      </header>
      {menuUsed && <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} activeHref={activeHref} onSearch={openSearch} />}
    </>
  );
}
