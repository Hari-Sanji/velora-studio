import { ServiceCard } from "@/components/cards/service-card";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { Service } from "@/types";

export function ServicesOverview({ services }: { services: Service[] }) {
  return (
    <section className="section-y relative border-t border-line" aria-labelledby="services-title">
      <div className="pointer-events-none absolute top-1/3 left-[-15%] size-[36rem] rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="02">What we do</SectionLabel>
            </Reveal>
            <h2 id="services-title" className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Services built\nfor what's next."} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <ButtonLink href="/services" variant="secondary" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>
        <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2" stagger={0.1}>
          {services.map((s, i) => (
            <RevealItem key={s.id} className="h-full">
              <ServiceCard service={s} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
