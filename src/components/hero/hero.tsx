import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { HeroVisual } from "./hero-visual";

export function Hero({ availability }: { availability: { enabled: boolean; label: string } }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-32" aria-labelledby="hero-title">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[-20%] left-[-10%] size-[40rem] rounded-full bg-accent/10 blur-[160px]" aria-hidden="true" />

      {/* 3D centerpiece */}
      <div className="pointer-events-none absolute inset-x-0 top-[10%] mx-auto h-[62vh] max-w-[46rem] md:top-[6%] md:right-[-6%] md:left-auto md:h-[92vh] md:w-[58vw] md:max-w-none lg:right-[-2%]">
        <HeroVisual />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 md:pb-14">
        {availability.enabled && (
          <Reveal delay={0.1} className="mb-8">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink/60 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-fg/80 backdrop-blur">
              <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
              {availability.label}
            </p>
          </Reveal>
        )}

        <h1 id="hero-title" className="text-display-xl font-medium uppercase">
          <SplitText text={"We make digital\nfeel different."} animateOnMount delay={0.2} stagger={0.08} accentWords={["different"]} />
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <Reveal delay={0.7} className="md:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              From ambitious startups to established businesses, we create beautiful digital experiences that turn ideas into impact.
            </p>
          </Reveal>
          <Reveal delay={0.85} className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <ButtonLink href="/contact" size="lg" arrow>
              Start a Project
            </ButtonLink>
            <ButtonLink href="/work" size="lg" variant="secondary">
              Explore Our Work
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-line pt-6 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">
          <span className="hidden sm:inline">Websites · Web Apps · E-Commerce · AI</span>
          <a href="#intro" className="inline-flex items-center gap-2 text-fg/70 transition-colors hover:text-fg">
            Scroll to explore <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
