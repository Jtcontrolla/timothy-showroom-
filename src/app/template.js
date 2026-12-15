"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

// The first page load is server-rendered fully visible (good for LCP);
// every client-side navigation after that gets a soft entrance transition.
let hasNavigated = false;

export default function Template({ children }) {
  const reduce = useReducedMotion();
  const animate = hasNavigated && !reduce;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
