import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({ eyebrow, title, description, action, align = "left", as: H = "h2", className = "" }) {
  const centered = align === "center";
  return (
    <Reveal
      stagger
      className={`mb-10 flex flex-col gap-6 md:mb-14 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"} ${className}`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`eyebrow mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
            <span className="h-px w-6 bg-accent-ink/70" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <H className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl lg:text-[2.875rem]">{title}</H>
        {description && <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
