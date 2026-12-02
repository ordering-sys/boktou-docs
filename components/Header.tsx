"use client";

import Link from "next/link";
import { BokTouLogo } from "@/components/BokTouLogo";
import Flag from "@/components/Flag";
import Search from "@/components/Search";
import type { SearchEntry } from "@/lib/search-index";
import { LANGS, ui, type Lang } from "@/lib/i18n";
import { setHtmlData, useHtmlData } from "@/lib/use-html-data";

/** Switches theme with a circle that grows out of the button (View Transitions API, where supported). */
function switchTheme(next: string, from: HTMLElement) {
  const apply = () => setHtmlData("theme", next);
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 500, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

/** Switches language with a short fade + slide (View Transitions API, where supported). */
function switchLang(next: Lang) {
  const d = document.documentElement;
  const apply = () => setHtmlData("lang", next);
  if (d.dataset.lang === next) return;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  d.dataset.vt = "lang"; // picks the language animation in globals.css
  document.startViewTransition(apply).finished.finally(() => delete d.dataset.vt);
}

export default function Header({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const theme = useHtmlData("theme", "dark");
  const lang = useHtmlData("lang", "en") as Lang;

  return (
    <header className="header">
      <Link href="/" className="brand" aria-label={ui.homeLabel[lang]}>
        <BokTouLogo />
      </Link>
      <div className="spacer" />
      <Search index={searchIndex} lang={lang} />
      <div className="lang-switch" role="group" aria-label={ui.language[lang]}>
        {LANGS.map((l) => (
          <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} onClick={() => switchLang(l.id)} title={l.label}>
            <Flag lang={l.id} />
            <span className="lang-switch-label">{l.short}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="icon-btn"
        onClick={(e) => switchTheme(theme === "dark" ? "light" : "dark", e.currentTarget)}
        aria-label={theme === "dark" ? ui.toLight[lang] : ui.toDark[lang]}
      >
        {theme === "dark" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" /></svg>
        )}
      </button>
    </header>
  );
}
