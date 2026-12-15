import { SearchX } from "lucide-react";

export default function EmptyState({ icon: Icon = SearchX, title, description, children, className = "" }) {
  return (
    <div className={`glass relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:py-20 ${className}`}>
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-md flex-col items-center">
        <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-bg-2 text-fg-2">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        {description && <p className="mt-3 text-pretty leading-relaxed text-muted">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </div>
  );
}
