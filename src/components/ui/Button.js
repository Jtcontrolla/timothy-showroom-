import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const VARIANTS = {
  primary:
    "bg-invert text-on-invert hover:shadow-[0_10px_40px_-10px_var(--glow)] [&_.btn-icon]:bg-on-invert/10",
  accent: "bg-accent text-on-accent hover:shadow-[0_12px_40px_-12px_var(--accent)] [&_.btn-icon]:bg-black/10",
  ghost: "glass text-fg hover:border-line-strong hover:bg-bg-3 [&_.btn-icon]:bg-fg/5",
  outline: "border border-line-strong text-fg hover:bg-bg-3 [&_.btn-icon]:bg-fg/5",
};

const SIZES = {
  sm: "h-9 pl-4 pr-1.5 text-sm gap-2 [&_.btn-icon]:h-6 [&_.btn-icon]:w-6",
  md: "h-12 pl-5 pr-2 text-[0.9375rem] gap-3 [&_.btn-icon]:h-8 [&_.btn-icon]:w-8",
  lg: "h-14 pl-6 pr-2 text-base gap-4 [&_.btn-icon]:h-10 [&_.btn-icon]:w-10",
};

const BASE =
  "group/btn relative inline-flex select-none items-center justify-between rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none";

/**
 * Pill button with a trailing icon disc that nudges on hover.
 * Renders a Next <Link> for internal hrefs, <a> for external/downloads, else <button>.
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon: Icon = ArrowUpRight,
  iconOnly = false,
  external = false,
  download,
  className = "",
  children,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  const content = (
    <>
      <span className="relative">{children}</span>
      {Icon && (
        <span className="btn-icon inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-rotate-12">
          <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
        </span>
      )}
    </>
  );

  if (href && (external || download !== undefined || /^(https?:|mailto:|tel:)/.test(href))) {
    return (
      <a
        href={href}
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...(download !== undefined && download !== false && { download: download === true ? "" : download })}
        {...props}
      >
        {content}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
