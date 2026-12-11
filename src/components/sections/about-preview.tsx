import { FounderCard } from "@/components/cards/founder-card";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { Founder } from "@/types";

export function AboutPreview({ founders }: { founders: Founder[] }) {
  return (
    <section className="section-y relative border-t border-line" aria-labelledby="about-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="06">The founders</SectionLabel>
            </Reveal>
            <h2 id="about-title" className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Two minds.\nOne creative vision."} accentWords={["vision"]} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <ButtonLink href="/about" variant="secondary" arrow>
              About the studio
            </ButtonLink>
          </Reveal>
        </div>
        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.15}>
          {founders.slice(0, 2).map((f, i) => (
            <RevealItem key={f.id} className={i === 1 ? "md:mt-24" : undefined}>
              <FounderCard founder={f} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
