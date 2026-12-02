"use client";

import { useSyncExternalStore } from "react";

/** Reads a `data-*` attribute on <html> and re-renders when it changes. */
export function useHtmlData(key: "lang" | "role" | "theme", fallback: string) {
  return useSyncExternalStore(
    (onChange) => {
      const obs = new MutationObserver(onChange);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: [`data-${key}`] });
      return () => obs.disconnect();
    },
    () => document.documentElement.dataset[key] || fallback,
    () => fallback,
  );
}

/** Sets a `data-*` attribute on <html> and remembers it. */
export function setHtmlData(key: "lang" | "role" | "theme", value: string) {
  const d = document.documentElement;
  d.dataset[key] = value;
  if (key === "lang") d.lang = value;
  try {
    localStorage.setItem(`docs-${key}`, value);
  } catch {
    /* Storage is optional. */
  }
}
