"use client";

import type { ReactNode } from "react";

/** Smoothly scrolls the window to the top (instantly if the user prefers reduced motion). */
export default function BackToTop({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      {children}
    </button>
  );
}
