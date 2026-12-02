import type { Metadata } from "next";
import { Poppins, Noto_Sans_Khmer, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./i18n.css";
import "./search.css";
import "./header.css";
import "./sidebar.css";
import "./toc.css";
import "./content.css";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const khmer = Noto_Sans_Khmer({ variable: "--font-khmer", subsets: ["khmer"], weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const grotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: { default: "BokTou Docs", template: "%s · BokTou Docs" },
  description: "BokTou guide for Owner and Cashier accounts of the ordering system.",
};

// Applies saved theme and role before paint so the page does not flash.
const boot = `try{var d=document.documentElement;d.dataset.theme=localStorage.getItem('docs-theme')||'dark';d.dataset.role=localStorage.getItem('docs-role')||'owner';var l=localStorage.getItem('docs-lang')||'en';d.dataset.lang=l;d.lang=l}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" data-role="owner" data-lang="en" suppressHydrationWarning className={`${poppins.variable} ${khmer.variable} ${mono.variable} ${grotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      {/* Browser extensions add attributes to <body>; don't treat that as a mismatch. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
