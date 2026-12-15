"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export const THEME_STORAGE_KEY = "ts-theme";
const DEFAULT_THEME = "dark";

/** Runs in <head> before paint so the stored theme never flashes. */
export const themeInitScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark')t='${DEFAULT_THEME}';d.setAttribute('data-theme',t);if(sessionStorage.getItem('ts-intro'))d.setAttribute('data-intro','seen');else sessionStorage.setItem('ts-intro','1');}catch(e){}})();`;

const ThemeContext = createContext({ theme: DEFAULT_THEME, toggleTheme: () => {}, setTheme: () => {} });

function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.getAttribute("data-theme") || DEFAULT_THEME;
const getServerSnapshot = () => DEFAULT_THEME;

function applyTheme(next) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {}
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.setAttribute("content", next === "dark" ? "#050505" : "#ffffff");
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next, origin) => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Circular reveal from the toggle when the View Transitions API is available.
    if (!reduce && document.startViewTransition && origin && document.visibilityState === "visible") {
      const { x, y } = origin;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(() => applyTheme(next));
      vt.ready
        .then(() =>
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
          )
        )
        .catch(() => {});
      return;
    }

    if (!reduce) {
      root.classList.add("theme-transition");
      window.setTimeout(() => root.classList.remove("theme-transition"), 500);
    }
    applyTheme(next);
  }, []);

  const toggleTheme = useCallback(
    (event) => {
      let origin;
      if (event?.currentTarget?.getBoundingClientRect) {
        const rect = event.currentTarget.getBoundingClientRect();
        origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      }
      setTheme(getSnapshot() === "dark" ? "light" : "dark", origin);
    },
    [setTheme]
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
