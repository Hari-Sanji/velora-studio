import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getService, getServices } from "@/lib/data/public";
import { ServiceIcon } from "@/components/icons/service-icon";
import { SectionLabel } from "@/components/ui/section-label";
import { SplitText } from "@/components/animations/split-text";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return { title: "Service not found" };
  return { title: s.title, description: s.short_description, alternates: { canonical: `/services/${s.slug}` } };
}

function List({ title, items, index }: { title: string; items: string[]; index: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card/40 p-8 md:p-10">
      <p className="font-mono text-xs text-subtle">{index}</p>
      <h2 className="mt-4 font-display text-2xl font-medium">{title}</h2>
      <ul className="mt-6 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 leading-relaxed text-fg/85">
            <Check className="mt-1 size-4 shrink-0 text-accent-2" aria-hidden="true" /> {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

async function ServiceDetail({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const [service, all] = await Promise.all([getService(slug), getServices()]);
  if (!service) notFound();
  const others = all.filter((s) => s.slug !== slug);

  return (
    <>
      <header className="relative overflow-hidden pt-40 pb-16 md:pt-52 md:pb-24">
        <div className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden="true" /> All services
          </Link>
          <div className="mt-10 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-xl border border-line bg-ink/60 text-accent-3">
              <ServiceIcon name={service.icon} className="size-6" />
            </span>
            <SectionLabel>Service</SectionLabel>
          </div>
          <h1 className="mt-8 max-w-5xl text-display-lg font-medium uppercase">
            <SplitText text={service.title} animateOnMount />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{service.description}</p>
            <div className="mt-10">
              <ButtonLink href="/contact" size="lg" arrow>
                Start a {service.title.split(" ")[0]} project
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="pb-24 md:pb-32" aria-label="Service details">
        <div className="container-x">
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            <RevealItem><List index="01" title="What we build" items={service.features} /></RevealItem>
            <RevealItem><List index="02" title="Benefits" items={service.benefits} /></RevealItem>
            <RevealItem><List index="03" title="Deliverables" items={service.deliverables} /></RevealItem>
          </RevealGroup>
          <Reveal className="mt-5 flex flex-col gap-6 rounded-2xl border border-line bg-card/40 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-mono text-xs text-subtle">04</p>
              <h2 className="mt-4 font-display text-2xl font-medium">Relevant technology</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {service.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-wider text-fg/80">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-subtle">
            Every project is scoped individually. Pricing, timelines and revisions are agreed in writing before we start.
          </p>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line py-20" aria-label="Other services">
          <div className="container-x">
            <SectionLabel>Other services</SectionLabel>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={`/services/${o.slug}`} className="group flex h-full items-center justify-between gap-4 bg-ink p-7 transition-colors hover:bg-card" data-cursor="hover">
                    <span className="font-display text-lg font-medium">{o.title}</span>
                    <ArrowUpRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}

export default function ServicePage(props: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ServiceDetail params={props.params} />
    </Suspense>
  );
}
