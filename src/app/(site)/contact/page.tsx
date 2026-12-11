import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons/social";
import { getSettings } from "@/lib/data/public";
import { whatsappHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell VÉLORA about your website, web application, e-commerce or AI project. We'll get back to you to discuss next steps.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { contact, social, inquiry, availability } = await getSettings();
  const options = [
    contact.email && { href: `mailto:${contact.email}`, label: "Email", value: contact.email, Icon: Mail },
    contact.whatsapp && { href: whatsappHref(contact.whatsapp), label: "WhatsApp", value: contact.whatsapp, Icon: WhatsappIcon },
    social.instagram && { href: social.instagram, label: "Instagram", value: social.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, ""), Icon: InstagramIcon },
    social.linkedin && { href: social.linkedin, label: "LinkedIn", value: "Connect with us", Icon: LinkedinIcon },
  ].filter(Boolean) as { href: string; label: string; value: string; Icon: React.ComponentType<{ className?: string }> }[];

  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-52 md:pb-36">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><SectionLabel>Contact</SectionLabel></Reveal>
            <h1 className="mt-8 text-display-md font-medium uppercase">
              <SplitText text={"Let's talk about\nyour next big idea."} animateOnMount accentWords={["idea"]} />
            </h1>
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                Share a few details about your project and we&apos;ll get back to you to set up a conversation. The more you tell us, the more useful our first reply will be.
              </p>
              {availability.enabled && (
                <p className="mt-8 inline-flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-fg/80">
                  <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" /> {availability.label}
                </p>
              )}
            </Reveal>
            {options.length > 0 && (
              <Reveal delay={0.4}>
                <h2 className="mt-12 font-mono text-[0.7rem] font-normal uppercase tracking-[0.2em] text-subtle">Or reach us directly</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {options.map(({ href, label, value, Icon }) => (
                    <li key={label}>
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 py-4" data-cursor="hover">
                        <span className="grid size-10 place-items-center rounded-full border border-line text-accent-3 transition-colors group-hover:border-accent-2">
                          <Icon className="size-4" />
                        </span>
                        <span>
                          <span className="block text-xs text-subtle">{label}</span>
                          <span className="block text-fg/90 transition-colors group-hover:text-fg">{value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
        <Reveal delay={0.2} className="lg:col-span-7">
          <InquiryForm budgetOptions={inquiry.budget_options} timelineOptions={inquiry.timeline_options} />
        </Reveal>
      </div>
    </section>
  );
}
