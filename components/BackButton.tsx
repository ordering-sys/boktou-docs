"use client";

import { useRouter } from "next/navigation";
import { ui } from "@/lib/i18n";
import T from "@/components/T";

/** Goes to the previous page; falls back to home when there is no history (opened from a link). */
export default function BackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="nf-btn nf-btn-ghost"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      <T v={ui.goBack} />
    </button>
  );
}
