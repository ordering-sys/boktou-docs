import Link from "next/link";
import { ui } from "@/lib/i18n";
import T from "@/components/T";
import BackButton from "@/components/BackButton";

/** The logo's QR "eye", used as the 0 in 404. */
function Eye() {
  return (
    <svg className="nf-eye" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="38" height="38" rx="11" fill="none" stroke="var(--primary)" strokeWidth="6" />
      <rect x="15" y="15" width="14" height="14" rx="4" fill="currentColor" />
    </svg>
  );
}

/** Shared "page not found" content, used by app/not-found.tsx and app/docs/not-found.tsx. */
export default function NotFound() {
  return (
    <div className="nf">
      <div className="nf-art" aria-hidden="true">
        <span>4</span><Eye /><span>4</span>
      </div>
      <h1 className="nf-title"><T v={ui.notFoundTitle} /></h1>
      <p className="nf-body"><T v={ui.notFoundBody} /></p>
      <div className="nf-actions">
        <Link href="/" className="nf-btn nf-btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" /><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" /></svg>
          <T v={ui.notFoundHome} />
        </Link>
        <BackButton />
      </div>
    </div>
  );
}
