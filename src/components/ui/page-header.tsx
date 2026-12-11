import { SectionLabel } from "./section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";

export function PageHeader({ label, title, intro, children }: { label: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden pt-40 pb-16 md:pt-52 md:pb-24">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
        </Reveal>
        <h1 className="mt-8 max-w-6xl text-display-lg font-medium uppercase">
          <SplitText text={title} />
        </h1>
        {intro && (
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
