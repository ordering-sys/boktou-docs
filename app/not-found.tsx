import type { Metadata } from "next";
import Link from "next/link";
import { BokTouLogo } from "@/components/BokTouLogo";
import NotFound from "@/components/NotFound";

export const metadata: Metadata = { title: "Page not found" };

// Any other unknown URL.
export default function RootNotFound() {
  return (
    <div className="not-found-page">
      <Link href="/" className="brand" aria-label="Bok Tou Docs home">
        <BokTouLogo />
      </Link>
      <main>
        <NotFound />
      </main>
    </div>
  );
}
