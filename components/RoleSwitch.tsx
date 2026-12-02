"use client";

import type { Role } from "@/lib/types";
import { ui } from "@/lib/i18n";
import { setHtmlData, useHtmlData } from "@/lib/use-html-data";
import T from "@/components/T";

const ICONS = {
  // crown
  owner: <path d="M3 18h18M4 15 3 6l5 4 4-6 4 6 5-4-1 9H4Z" />,
  // cash register / receipt
  cashier: <><rect x="3" y="11" width="18" height="9" rx="2" /><path d="M7 11V5h10v6M10 8h4M7 15h2M11 15h2M15 15h2" /></>,
};

export default function RoleSwitch() {
  const role = useHtmlData("role", "owner") as Role;

  return (
    <div className="role-switch">
      <div className="nav-label" id="role-label"><T v={ui.viewingAs} /></div>
      <div className="segmented" role="group" aria-labelledby="role-label">
        {(["owner", "cashier"] as const).map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setHtmlData("role", r)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[r]}</svg>
            <T v={ui[r]} />
          </button>
        ))}
      </div>
    </div>
  );
}
