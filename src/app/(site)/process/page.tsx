import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How a project with VÉLORA works — from the first inquiry to launch and post-launch support.",
  alternates: { canonical: "/process" },
};

const JOURNEY = [
  { no: "01", title: "Initial inquiry", text: "You tell us about your project through the contact form, email or WhatsApp. We reply to arrange a conversation." },
  { no: "02", title: "Requirement discussion", text: "A call to understand your business, audience, goals, must-have features and any constraints." },
  { no: "03", title: "Project proposal", text: "We send a written proposal covering the recommended approach, deliverables and an estimate." },
  { no: "04", title: "Scope & timeline agreement", text: "Together we confirm the final scope, milestones, timeline, revision rounds and payment terms." },
  { no: "05", title: "Design approval", text: "We design the key pages or screens and refine them with your feedback until you're happy to approve." },
  { no: "06", title: "Development", text: "We build the approved design — frontend, backend and integrations — sharing progress along the way." },
  { no: "07", title: "Testing", text: "We test across devices and browsers, check performance, accessibility, forms and security basics." },
  { no: "08", title: "Client review", text: "You review the finished build on a private preview link and request any final changes within scope." },
  { no: "09", title: "Final delivery", text: "We launch to your domain, hand over access and walk you through managing your new site or app." },
  { no: "10", title: "Post-launch support", text: "We stay available for fixes and improvements according to the support arrangement we've agreed." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        label="Our process"
        title={"From first hello\nto launch day."}
        intro="A clear, collaborative journey with no surprises. Here's exactly what happens when you work with VÉLORA."
      />
      <section className="pb-24 md:pb-32" aria-label="Project journey">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="space-y-6 md:sticky md:top-32">
              <Reveal><SectionLabel>The journey</SectionLabel></Reveal>
              <Reveal delay={0.1} className="rounded-2xl border border-line bg-card/50 p-6 text-sm leading-relaxed text-muted">
                <p className="font-medium text-fg">Good to know</p>
                <p className="mt-2">Pricing, delivery time and the number of revisions depend on the project&apos;s scope and are set out in the final written agreement before any work begins.</p>
              </Reveal>
            </div>
          </div>
          <div className="md:col-span-8">
            <ProcessTimeline steps={JOURNEY} />
          </div>
        </div>
      </section>
      <CTA title={"Ready for\nstep one?"} button="Send an inquiry" />
    </>
  );
}
