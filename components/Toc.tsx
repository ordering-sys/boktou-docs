"use client";

import { useEffect, useState } from "react";
import type { L } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import T from "@/components/T";

type Item = { id: string; title: L; ownerOnly?: boolean };

/** "On this page": links to the sections, marking the one being read. */
export default function Toc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    // The current section is the last heading that has scrolled past the top band.
    const update = () => {
      const visible = items
        .map((i) => document.getElementById(i.id))
        .filter((el): el is HTMLElement => !!el && el.offsetParent !== null); // skip hidden owner-only sections
      if (!visible.length) return;
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = visible[0].id;
      for (const el of visible) if (el.getBoundingClientRect().top <= 120) current = el.id;
      setActive(atBottom ? visible[visible.length - 1].id : current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items]);

  /** Smoothly scroll to a section, keep the #anchor in the address bar, and mark it right away. */
  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    // Let the browser handle new-tab / modified clicks normally.
    if (!el || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // scroll-margin-top on headings keeps them clear of the sticky header.
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
    // Move keyboard focus to the section for screen readers, without a second jump.
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  if (!items.length) return null;

  return (
    <aside className="toc" aria-label="On this page">
      <div className="toc-inner">
        <div className="toc-title">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13" /></svg>
          <T v={ui.onThisPage} />
        </div>
        <nav className="toc-list">
          {items.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={s.ownerOnly ? "owner-only" : undefined}
              aria-current={active === s.id ? "location" : undefined}
              onClick={(e) => scrollToSection(e, s.id)}
            >
              <T v={s.title} />
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
