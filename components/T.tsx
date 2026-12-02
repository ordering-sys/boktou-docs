import type { L } from "@/lib/i18n";

/**
 * Renders both languages; CSS shows the one in <html data-lang>.
 * Pages are prerendered, so switching language needs no reload.
 */
export default function T({ v }: { v: L }) {
  return (
    <>
      <span lang="en" className="i18n-en">{v.en}</span>
      <span lang="km" className="i18n-km">{v.km}</span>
    </>
  );
}
