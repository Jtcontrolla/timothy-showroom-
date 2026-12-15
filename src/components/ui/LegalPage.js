import PageHeader from "@/components/ui/PageHeader";

export default function LegalPage({ title, description, updated, crumbs, children }) {
  return (
    <>
      <PageHeader eyebrow={`Last updated ${updated}`} title={title} description={description} breadcrumbs={crumbs} />
      <div className="container-x">
        <article className="max-w-3xl space-y-10 text-fg-2 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-fg [&_li]:leading-relaxed [&_p]:mt-4 [&_p]:leading-relaxed [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </article>
      </div>
    </>
  );
}
