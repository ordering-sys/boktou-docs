"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ui, type Lang } from "@/lib/i18n";
import type { SearchEntry } from "@/lib/search-index";
import { useHtmlData } from "@/lib/use-html-data";

const MAX = 8;
/** Wait this long after the last keystroke before searching. */
const DEBOUNCE_MS = 180;

/** Returns `value`, updated only after it has stopped changing for `ms`. */
function useDebounced<T>(value: T, ms: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return debounced;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps the searched words in <mark>. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const re = new RegExp(`(${words.map(escapeRe).join("|")})`, "gi");
  return <>{text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>;
}

export default function Search({ index, lang }: { index: SearchEntry[]; lang: Lang }) {
  const router = useRouter();
  const role = useHtmlData("role", "owner");
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // Ctrl/Cmd + K focuses the box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Search the debounced query so results don't flicker on every keystroke.
  const searched = useDebounced(query, DEBOUNCE_MS);
  const words = useMemo(() => searched.trim().toLowerCase().split(/\s+/).filter(Boolean), [searched]);
  const pending = query.trim() !== searched.trim();

  // New results: start from the top again.
  useEffect(() => setActive(0), [searched]);

  const results = useMemo(() => {
    if (!words.length) return [];
    const other: Lang = lang === "en" ? "km" : "en";
    return index
      .filter((e) => !(role === "cashier" && e.ownerOnly))
      .map((e) => {
        const title = e.title[lang].toLowerCase();
        // Match in the current language, falling back to the other one.
        const hay = e.text[lang] + " " + e.text[other];
        if (!words.every((w) => hay.includes(w))) return null;
        const score = words.reduce((s, w) => s + (title.includes(w) ? 2 : 0), 0) + (e.anchor ? 0 : 1);
        return { e, score };
      })
      .filter((r): r is { e: SearchEntry; score: number } => r !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX)
      .map((r) => r.e);
  }, [words, index, lang, role]);

  const go = (e: SearchEntry) => {
    router.push(`/docs/${e.slug}${e.anchor ? `#${e.anchor}` : ""}`);
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
  };

  const onKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (ev.key === "Enter" && results[active]) { ev.preventDefault(); go(results[active]); }
    else if (ev.key === "Escape") { setOpen(false); inputRef.current?.blur(); }
  };

  // Open once there is a debounced query; stays mounted so it can animate out.
  const showPanel = open && query.trim() !== "" && searched.trim() !== "";

  return (
    <div className="search-wrap">
      <label className="search">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="sr-only">{ui.searchLabel[lang]}</span>
        <input
          ref={inputRef}
          type="search"
          value={query}
          placeholder={ui.searchPlaceholder[lang]}
          role="combobox"
          aria-expanded={showPanel}
          aria-controls="search-results"
          aria-autocomplete="list"
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
        />
        {/* Fixed-size slot: swapping the hint and spinner never resizes the input. */}
        <span className="search-slot" aria-hidden="true">
          <span className="kbd" data-hidden={pending}>Ctrl K</span>
          <span className="search-spinner" data-hidden={!pending} />
        </span>
      </label>
      <ul
        id="search-results"
        className="search-results"
        role="listbox"
        data-open={showPanel}
        aria-hidden={!showPanel}
        aria-busy={pending}
      >
        {results.length === 0 ? (
          <li className="search-empty" key={`empty-${searched}`}>{ui.searchEmpty[lang]}</li>
        ) : (
          results.map((r, i) => (
            <li
              // Keyed by query too, so the cascade replays for each new search.
              key={`${searched}|${r.slug}#${r.anchor ?? ""}`}
              role="option"
              aria-selected={i === active}
              className="search-item"
              style={{ "--i": i } as React.CSSProperties}
              onMouseEnter={() => setActive(i)}
              // mousedown (not click) so it runs before the input's blur closes the list
              onMouseDown={(ev) => { ev.preventDefault(); go(r); }}
            >
              <span className="search-item-title"><Highlight text={r.title[lang]} words={words} /></span>
              {r.anchor && <span className="search-item-page">{r.page[lang]}</span>}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
