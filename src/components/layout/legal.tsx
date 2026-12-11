import { PageHeader } from "@/components/ui/page-header";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader label="Legal" title={title} intro={`Last updated: ${updated}`} />
      <section className="pb-28">
        <div className="container-x grid md:grid-cols-12">
          <div className="prose-legal space-y-10 text-fg/80 md:col-span-8 md:col-start-3 [&_a]:text-accent-3 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-fg [&_li]:leading-relaxed [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
