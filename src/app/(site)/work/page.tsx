import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCard } from "@/components/cards/project-card";
import { WorkGrid } from "@/components/work/work-grid";
import { CTA } from "@/components/sections/cta";
import { getProjects } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected website, web application, e-commerce and AI projects and design concepts by VÉLORA Digital Studio.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();
  const cards = Object.fromEntries(projects.map((p, i) => [p.id, <ProjectCard key={p.id} project={p} index={i} aspect={i % 2 ? "aspect-[4/5]" : "aspect-[16/11]"} priority={i < 2} />]));
  const anyConcept = projects.some((p) => p.is_concept);
  return (
    <>
      <PageHeader
        label="Work"
        title={"Work that speaks\nfor itself."}
        intro="A selection of websites, applications and experiences — each one designed and built from the ground up."
      >
        {anyConcept && (
          <p className="mt-6 max-w-2xl rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 text-sm text-fg/80">
            <span className="font-medium text-accent-3">A note on concepts:</span> projects labelled “Concept project” are self-initiated design explorations created to show our approach. They are not paid client work.
          </p>
        )}
      </PageHeader>
      <section className="pb-28 md:pb-40" aria-label="Projects">
        <div className="container-x">
          <WorkGrid projects={projects} cards={cards} />
        </div>
      </section>
      <CTA title={"Your project\ncould be next."} />
    </>
  );
}
