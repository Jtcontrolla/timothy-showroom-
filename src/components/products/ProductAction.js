import { ArrowUpRight, Clock, Download, ExternalLink, ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import { getProductAction } from "@/lib/productUtils";

/**
 * The single place that decides how a product is obtained:
 *  - paid + valid Selar URL  → same-tab link to the exact Selar checkout
 *  - free + downloadUrl      → direct download
 *  - free + externalUrl      → opens resource in a new tab
 *  - anything else           → disabled "Coming Soon" (never a broken link)
 */
export default function ProductAction({ product, size = "lg", className = "", showNote = true, variant }) {
  const action = getProductAction(product);

  if (action.kind === "unavailable") {
    return (
      <div className={className}>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-dashed border-line-strong font-medium text-muted ${size === "lg" ? "h-14 px-6" : size === "sm" ? "h-9 px-4 text-sm" : "h-12 px-5"}`}
        >
          <Clock className="h-4 w-4" aria-hidden="true" />
          {action.label}
        </button>
        {showNote && action.note && <p className="mt-3 text-center text-xs text-muted">{action.note}</p>}
      </div>
    );
  }

  const icon = { buy: ShoppingBag, download: Download, external: ExternalLink }[action.kind] || ArrowUpRight;
  return (
    <Button
      href={action.href}
      size={size}
      variant={variant || (action.kind === "buy" ? "accent" : "primary")}
      icon={icon}
      external={action.external}
      download={action.download ? true : undefined}
      className={`w-full ${className}`}
      data-action={action.kind}
    >
      {action.label}
    </Button>
  );
}
