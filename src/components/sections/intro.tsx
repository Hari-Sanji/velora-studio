import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { Divider } from "@/components/animations/divider";
import { ScrollWords } from "./scroll-words";

const PILLARS = [
  { k: "Design", v: "Brand-led interfaces, made from a blank page." },
  { k: "Engineering", v: "Fast, secure, full-stack builds on modern tools." },
  { k: "Partnership", v: "Two founders, involved from first call to launch." },
];

export function Intro() {
  return (
    <section id="intro" className="section-y relative scroll-mt-20" aria-labelledby="intro-title">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="01">Who we are</SectionLabel>
        </Reveal>
        <h2 id="intro-title" className="mt-8 max-w-6xl text-display-md font-medium uppercase">
          <SplitText text={"Good design gets attention.\nGreat experiences build trust."} accentWords={["trust"]} />
        </h2>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-6">
            <ScrollWords
              className="font-display text-2xl leading-snug font-normal tracking-tight md:text-[2.1rem] md:leading-[1.25]"
              accentWords={["websites", "applications", "AI-powered"]}
              text="VÉLORA is an independent creative digital studio. We design and build modern websites, full-stack web applications and AI-powered experiences for businesses that want to stand out — with the care of a small team and the standards of a big one."
            />
          </div>
        </div>
        <Divider className="mt-20" />
        <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-3">
          {PILLARS.map((p, i) => (
            <RevealItem key={p.k}>
              <p className="font-mono text-xs text-subtle">0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl font-medium">{p.k}</h3>
              <p className="mt-2 text-muted">{p.v}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
