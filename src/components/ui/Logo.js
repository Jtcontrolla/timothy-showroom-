import Link from "next/link";

/**
 * TS monogram — one continuous top stroke forms both the T's crossbar
 * and the S's shoulder; the S is built from right-angled strokes on the same grid.
 */
export function LogoMark({ className = "h-8 w-8", framed = true, accent = true, strokeWidth = 2.6, title }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {framed && <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.5" />}
      <path d="M8 11H32M15 11V29M24 11V20H32V29H22" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" strokeLinejoin="miter" />
      {accent && <rect x="29.6" y="27" width="4.4" height="4.4" fill="var(--accent)" stroke="none" />}
    </svg>
  );
}

export default function Logo({ className = "", showName = true, onClick }) {
  return (
    <Link href="/" onClick={onClick} className={`group inline-flex items-center gap-3 text-fg ${className}`} aria-label="Timothy Showroom — home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 ease-out-expo group-hover:rotate-[-6deg]" />
      {showName && (
        <span className="flex flex-col leading-none">
          <span className="text-[0.8rem] font-semibold tracking-[0.22em]">TIMOTHY</span>
          <span className="mt-1 font-mono text-[0.6rem] tracking-[0.42em] text-muted">SHOWROOM</span>
        </span>
      )}
    </Link>
  );
}
