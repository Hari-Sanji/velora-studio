import { WHY_US } from "@/config/site";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

export function WhyUs() {
  return (
    <section className="section-y relative overflow-hidden border-t border-line" aria-labelledby="why-title">
      <div className="pointer-events-none absolute right-[-10%] bottom-0 size-[34rem] rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <div className="container-x relative grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <Reveal>
              <SectionLabel index="04">Why VÉLORA</SectionLabel>
            </Reveal>
            <h2 id="why-title" className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Small team.\nBig creative\nenergy."} accentWords={["energy"]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                Working with a small studio means fewer handoffs, faster decisions and two founders who genuinely care how your project turns out.
              </p>
            </Reveal>
          </div>
        </div>
        <RevealGroup className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 md:col-span-7">
          {WHY_US.map((item, i) => (
            <RevealItem key={item.title} className="group bg-ink p-8 transition-colors duration-500 hover:bg-card md:p-10">
              <span className="font-mono text-xs text-accent-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
