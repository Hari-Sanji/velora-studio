import { ButtonLink } from "@/components/ui/button";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";

export function CTA({
  title = "Let's create something\nextraordinary.",
  text = "Have an idea, a business or a project waiting to happen? Let's bring it to life.",
  button = "Tell Us About Your Project",
}: {
  title?: string;
  text?: string;
  button?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line" aria-labelledby="cta-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 h-[46rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.35),rgba(139,92,246,0.08)_55%,transparent)]" />
        <div className="grid-lines absolute inset-0" />
      </div>
      <div className="container-x relative flex flex-col items-center py-32 text-center md:py-48">
        <h2 id="cta-title" className="text-display-lg font-medium uppercase">
          <SplitText text={title} accentWords={["extraordinary"]} />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{text}</p>
        </Reveal>
        <Reveal delay={0.45} className="mt-12">
          <ButtonLink href="/contact" size="lg" arrow>
            {button}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
