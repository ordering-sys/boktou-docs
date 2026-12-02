import Link from "next/link";
import { BokTouLogo } from "@/components/BokTouLogo";
import BackToTop from "@/components/BackToTop";
import T from "@/components/T";
import { ui } from "@/lib/i18n";

/** Contact links shown as icons in the footer. TODO: replace placeholder URLs. */
const SOCIALS = [
  {
    name: "Facebook",
    href: "https://facebook.com/boktou",
    icon: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" />,
  },
  {
    name: "Telegram",
    href: "https://t.me/boktou",
    icon: <path d="M21.5 4.5 2.8 11.7c-.9.4-.9 1.4 0 1.7l4.7 1.5 1.8 5.6c.2.6 1 .8 1.5.3l2.6-2.4 4.9 3.6c.6.4 1.4.1 1.6-.6l3.2-15.1c.2-1-.7-1.8-1.6-1.4ZM9.6 14.4l8.3-7.3-6.7 8.6-.3 3.1-1.3-4.4Z" />,
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@boktou",
    icon: <path d="M16.5 3c.4 2.3 1.9 3.9 4 4.1v3.3a7.6 7.6 0 0 1-4-1.3v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.4a2.3 2.3 0 1 0 1.4 2.1V3h3.3Z" />,
  },
];

/** Site footer for docs pages (rendered by app/docs/layout.tsx). */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label={ui.homeLabel.en}><BokTouLogo /></Link>
          <p><T v={ui.footerTagline} /></p>
        </div>
        <nav className="footer-links">
          <ul className="footer-social">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={`social-${s.name.toLowerCase()}`}>
                  <span className="footer-social-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{s.icon}</svg>
                  </span>
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <BackToTop>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            <T v={ui.footerTop} />
          </BackToTop>
        </nav>
        <p className="footer-copy">© 2026 Bok Tou. <T v={ui.footerRights} /></p>
      </div>
    </footer>
  );
}
