"use client";

import Image from "next/image";
import { useRef } from "react";
import { ui, type L, type Lang } from "@/lib/i18n";
import { useHtmlData } from "@/lib/use-html-data";
import T from "@/components/T";

type Props = { src: string; width: number; height: number; lqip?: string; alt: L; caption?: L };

/** A screenshot in the article. Click (or Enter) opens it full size in a dialog; Esc or a click outside closes it. */
export default function DocImage({ src, width, height, lqip, alt, caption }: Readonly<Props>) {
  const lang = useHtmlData("lang", "en") as Lang;
  const dialog = useRef<HTMLDialogElement>(null);
  const altText = alt[lang] || alt.en;

  return (
    <figure className="doc-image">
      <button type="button" className="doc-image-frame" onClick={() => dialog.current?.showModal()} aria-label={`${ui.enlargeImage[lang]}: ${altText}`}>
        <Image
          src={src}
          alt={altText}
          width={width}
          height={height}
          sizes="(max-width: 900px) 100vw, 760px"
          placeholder={lqip ? "blur" : "empty"}
          blurDataURL={lqip}
        />
        <span className="doc-image-zoom" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
        </span>
      </button>
      {caption && <figcaption><T v={caption} /></figcaption>}

      <dialog
        ref={dialog}
        className="doc-image-dialog"
        aria-label={altText}
        // A click on the backdrop (the dialog itself, not the image) closes it.
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        <div className="doc-image-tools">
          <button type="button" className="doc-image-tool" onClick={() => dialog.current?.close()} aria-label={ui.close[lang]} title={ui.close[lang]}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
        {/* Full-size original from the CDN. */}
        <Image src={src} alt={altText} width={width} height={height} sizes="100vw" quality={90} />
        {caption && <p className="doc-image-dialog-caption"><T v={caption} /></p>}
      </dialog>
    </figure>
  );
}
