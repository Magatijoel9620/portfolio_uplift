"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * Replays a restrained page-entry reveal whenever the App Router enters
 * a new route. Kept at the root template so the treatment is consistent
 * across static, dynamic, product, guide and archive pages.
 */
export default function SitePageTemplate({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isMobile ? 8 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isMobile ? 0.38 : 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0"
    >
      {children}
    </motion.div>
  );
}
