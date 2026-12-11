import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { FounderCard } from "@/components/cards/founder-card";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { CTA } from "@/components/sections/cta";
import { PROCESS_STEPS } from "@/config/site";
import { getFounders } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "About",
  description: "VÉLORA is an independent two-person creative digital studio founded by Hari V P and Kaviya R.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { t: "Clarity over noise", d: "If it doesn't help someone understand, decide or act, it doesn't make the cut." },
  { t: "Craft in the details", d: "Spacing, motion, copy, load time — the small things are what people feel." },
  { t: "Honest partnership", d: "Straight answers on scope, timelines and trade-offs, from day one." },
  { t: "Built to last", d: "Clean, documented code on dependable technology you won't outgrow next year." },
];

export default async function AboutPage() {
  const founders = await getFounders();
  return (
    <>
      <PageHeader
        label="About"
        title={"We're here to make\ndigital better."}
        intro="VÉLORA is an independent, two-person creative digital studio. We started it to do the kind of work we'd want to receive ourselves: thoughtful, well-made and genuinely useful."
      />

      <section className="pb-24 md:pb-32" aria-labelledby="story-title">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal><SectionLabel index="01">Our story</SectionLabel></Reveal>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-fg/80 md:col-span-7 md:col-start-6">
            <h2 id="story-title" className="font-display text-display-sm font-medium text-fg">
              <SplitText text="A small studio with a simple belief: every business deserves a digital presence it's proud of." />
            </h2>
            <Reveal><p>Too many websites look the same, load slowly and say very little. We set up VÉLORA to change that for the startups, local businesses, creators and growing companies we work with — combining design and engineering under one roof so nothing gets lost between the two.</p></Reveal>
            <Reveal><p>Because we&apos;re small, you work directly with the founders. That means fewer handoffs, faster decisions and a team that actually remembers the details of your project.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 md:py-32" aria-labelledby="philosophy-title">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal><SectionLabel index="02">Philosophy &amp; approach</SectionLabel></Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <h2 id="philosophy-title" className="font-display text-display-sm font-medium">
              <SplitText text="Design that earns attention. Engineering that earns trust." />
            </h2>
            <Reveal className="mt-8 grid gap-8 text-fg/80 sm:grid-cols-2">
              <p className="leading-relaxed">We start with your goals and your audience, not with a template. Every page is structured around what visitors need to understand and what you want them to do next.</p>
              <p className="leading-relaxed">Then we build it properly: responsive, accessible, fast and secure, with tools that are well supported and easy to maintain long after launch.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 md:py-32" aria-labelledby="values-title">
        <div className="container-x">
          <Reveal><SectionLabel index="03">Our values</SectionLabel></Reveal>
          <h2 id="values-title" className="sr-only">Our values</h2>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <RevealItem key={v.t} className="bg-ink p-8 transition-colors duration-500 hover:bg-card md:p-10">
                <span className="font-mono text-xs text-accent-3">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-xl font-medium">{v.t}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="border-t border-line py-24 md:py-32" aria-labelledby="founders-title">
        <div className="container-x">
          <Reveal><SectionLabel index="04">The founders</SectionLabel></Reveal>
          <h2 id="founders-title" className="mt-8 text-display-md font-medium uppercase">
            <SplitText text={"Two minds.\nOne creative vision."} accentWords={["vision"]} />
          </h2>
          <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.15}>
            {founders.map((f, i) => (
              <RevealItem key={f.id} className={i % 2 === 1 ? "md:mt-24" : undefined}>
                <FounderCard founder={f} index={i} detailed />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="border-t border-line py-24 md:py-32" aria-labelledby="creative-process-title">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <Reveal><SectionLabel index="05">Creative process</SectionLabel></Reveal>
              <h2 id="creative-process-title" className="mt-8 font-display text-display-sm font-medium">How an idea becomes a launch.</h2>
            </div>
          </div>
          <div className="md:col-span-8"><ProcessTimeline steps={PROCESS_STEPS} /></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
