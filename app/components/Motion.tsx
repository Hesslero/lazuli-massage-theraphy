"use client";

import { useEffect, useState } from "react";

/**
 * Page-level motion: scroll reveals, the visit-path progress line and the
 * back-to-top button. Content stays visible without JS or with reduced motion.
 */
export function Motion() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let observer: IntersectionObserver | undefined;

    if (!reduced) {
      root.classList.add("motion");
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              observer?.unobserve(e.target);
            }
          }),
        { threshold: 0.15 },
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => observer?.observe(el));
    }

    const path = document.querySelector<HTMLElement>("[data-path]");
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      if (path) {
        const r = path.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / (r.height + innerHeight * 0.2)));
        path.style.setProperty("--progress", reduced ? "1" : p.toFixed(3));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      root.classList.remove("motion");
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a
      href="#top"
      className={`back-to-top ${showTop ? "visible" : ""}`}
      aria-label="Back to top"
      tabIndex={showTop ? 0 : -1}
    >
      <span aria-hidden>↑</span>
    </a>
  );
}
