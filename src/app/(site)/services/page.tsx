import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ServiceIcon } from "@/components/icons/service-icon";
import { Reveal } from "@/components/animations/reveal";
import { CTA } from "@/components/sections/cta";
import { getServices } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Services",
  description: "Website design and development, full-stack web applications, e-commerce experiences and AI-powered solutions by VÉLORA Digital Studio.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader
        label="Services"
        title={"We design. We develop.\nWe make it matter."}
        intro="Four focused disciplines, one studio. Whether you need a website that wins trust or an application that runs your business, we take it from first sketch to launch."
      />
      <section className="pb-24 md:pb-40" aria-label="Our services">
        <div className="container-x">
          <ul className="border-t border-line">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <Reveal className="group grid gap-10 py-14 md:grid-cols-12 md:py-20">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-5">
                      <span className="font-mono text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      <span className="grid size-12 place-items-center rounded-xl border border-line text-accent-3">
                        <ServiceIcon name={s.icon} className="size-5" />
                      </span>
                    </div>
                    <h2 className="mt-8 font-display text-display-sm font-medium tracking-tight">{s.title}</h2>
                    <p className="mt-5 max-w-md leading-relaxed text-muted">{s.description}</p>
                    <Link href={`/services/${s.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent-3" data-cursor="hover">
                      Explore {s.title}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="md:col-span-6 md:col-start-7">
                    <h3 className="font-mono text-[0.7rem] font-normal uppercase tracking-[0.2em] text-subtle">What&apos;s included</h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 rounded-xl border border-line bg-card/40 px-4 py-3.5 text-fg/90">
                          <Check className="size-4 shrink-0 text-accent-2" aria-hidden="true" /> {f}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                      {s.technologies.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-wider text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-14 max-w-2xl text-sm leading-relaxed text-subtle">
            Pricing, delivery time and the number of revision rounds depend on the scope of each project and are confirmed in a written proposal before work begins.
          </Reveal>
        </div>
      </section>
      <CTA title={"Not sure which\nservice fits?"} text="Tell us what you're trying to achieve and we'll recommend the right approach — no obligation." button="Talk to us" />
    </>
  );
}
