import { ProjectCard } from "@/components/cards/project-card";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

// Alternating editorial composition: wide / narrow-offset / wide-right ...
const LAYOUT = [
  { col: "md:col-span-7", aspect: "aspect-[16/11]" },
  { col: "md:col-span-5 md:mt-40", aspect: "aspect-[4/5]" },
  { col: "md:col-span-8 md:col-start-3", aspect: "aspect-[16/9]" },
];

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const anyConcept = projects.some((p) => p.is_concept);
  return (
    <section className="section-y relative border-t border-line" aria-labelledby="work-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="03">Selected work</SectionLabel>
            </Reveal>
            <h2 id="work-title" className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Ideas, crafted\ninto experiences."} />
            </h2>
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            {anyConcept && (
              <p className="text-sm leading-relaxed text-muted">
                Projects marked <span className="text-accent-3">Concept</span> are self-initiated design explorations that show our approach — not paid client work.
              </p>
            )}
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-12">
          {projects.map((p, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <div key={p.id} className={cn(l.col)}>
                <ProjectCard project={p} index={i} aspect={l.aspect} priority={i === 0} />
              </div>
            );
          })}
        </div>

        <Reveal className="mt-24 flex justify-center">
          <ButtonLink href="/work" size="lg" variant="secondary" arrow>
            View all work
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
