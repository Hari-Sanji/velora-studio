import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/animations/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { CTA } from "@/components/sections/cta";
import { FAQS } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with VÉLORA — pricing, timelines, revisions, support and more.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHeader label="FAQ" title={"Questions,\nanswered."} intro="Everything you might want to know before starting a project with us. Can't find your answer? Just ask." />
      <section className="pb-24 md:pb-36" aria-label="Frequently asked questions">
        <div className="container-x grid md:grid-cols-12">
          <div className="divide-y divide-line border-y border-line md:col-span-9 md:col-start-4">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={Math.min(i * 0.04, 0.2)}>
                <details className="group py-2" name="faq">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden" data-cursor="hover">
                    <span className="flex gap-5">
                      <span className="pt-1.5 font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-xl font-medium tracking-tight md:text-2xl">{f.q}</span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-accent-2 group-open:bg-accent/10">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="max-w-3xl pb-8 pl-10 leading-relaxed text-muted md:text-lg">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title={"Still have\nquestions?"} text="We're happy to talk it through. Send us a message and we'll get back to you." button="Ask us anything" />
    </>
  );
}
