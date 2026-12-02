import type { Lang } from "@/lib/i18n";

/** Small inline SVG flags (emoji flags don't render on Windows). */
export default function Flag({ lang }: { lang: Lang }) {
  const common = { width: 24, height: 16, viewBox: "0 0 60 40", "aria-hidden": true, className: "flag" } as const;
  if (lang === "km") {
    return (
      <svg {...common}>
        <rect width="60" height="40" fill="#032EA1" />
        <rect y="10" width="60" height="20" fill="#E00025" />
        {/* simplified Angkor Wat */}
        <g fill="#fff">
          <rect x="18" y="25" width="24" height="2" />
          <rect x="20" y="20" width="4" height="5" />
          <rect x="36" y="20" width="4" height="5" />
          <rect x="27" y="17" width="6" height="8" />
          <polygon points="20,20 22,15 24,20" />
          <polygon points="36,20 38,15 40,20" />
          <polygon points="27,17 30,11 33,17" />
          <rect x="24" y="22" width="12" height="3" />
        </g>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <clipPath id="uk-clip"><rect width="60" height="40" /></clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3" />
        <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
      </g>
    </svg>
  );
}
