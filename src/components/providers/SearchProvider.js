"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import SearchOverlay from "@/components/ui/SearchOverlay";

const SearchContext = createContext({ open: false, openSearch: () => {}, closeSearch: () => {} });

export function SearchProvider({ items, children }) {
  const [open, setOpen] = useState(false);
  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <SearchContext.Provider value={{ open, openSearch, closeSearch }}>
      {children}
      <SearchOverlay open={open} onClose={closeSearch} items={items} />
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);
