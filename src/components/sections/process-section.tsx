import { PROCESS_STEPS } from "@/config/site";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ProcessTimeline } from "./process-timeline";

export function ProcessSection() {
  return (
    <section className="section-y relative border-t border-line" aria-labelledby="process-title">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <SectionLabel index="05">How we work</SectionLabel>
            </Reveal>
            <h2 id="process-title" className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Our\nprocess."} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-sm leading-relaxed text-muted">A clear, collaborative path from first conversation to launch — and beyond.</p>
              <div className="mt-8">
                <ButtonLink href="/process" variant="secondary" arrow>
                  The full journey
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="md:col-span-8">
          <ProcessTimeline steps={PROCESS_STEPS} />
        </div>
      </div>
    </section>
  );
}
