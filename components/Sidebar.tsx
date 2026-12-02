"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavGroup } from "@/lib/types";
import RoleSwitch from "@/components/RoleSwitch";
import T from "@/components/T";

export default function Sidebar({ nav }: { nav: NavGroup[] }) {
  const pathname = usePathname();
  return (
    <nav className="sidebar" aria-label="Documentation">
      <RoleSwitch />
      {nav.map((g) => (
        <div key={g.group.en} className={`nav-group${g.ownerOnly ? " owner-only" : ""}`}>
          <div className="nav-label"><T v={g.group} /></div>
          {g.items.map((it) => {
            const href = `/docs/${it.slug}`;
            return (
              <Link key={it.slug} href={href} className={`nav-link${it.ownerOnly ? " owner-only" : ""}`} aria-current={pathname === href ? "page" : undefined}>
                <T v={it.title} />
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
