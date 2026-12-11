import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { getProject, getProjects } from "@/lib/data/public";
import { categoryLabel, SITE_URL } from "@/config/site";
import { SectionLabel } from "@/components/ui/section-label";
import { ConceptBadge } from "@/components/ui/tag";
import { SplitText } from "@/components/animations/split-text";
import { Reveal } from "@/components/animations/reveal";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { CTA } from "@/components/sections/cta";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return { title: "Project not found" };
  const p = found.project;
  const title = `${p.title} — ${p.subtitle}${p.is_concept ? " (Concept)" : ""}`;
  return {
    title,
    description: p.short_description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.short_description, images: p.cover_image ? [{ url: p.cover_image }] : undefined },
  };
}

function Block({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-subtle">{index}</p>
        <h2 className="mt-3 font-display text-2xl font-medium md:text-3xl">{title}</h2>
      </div>
      <div className="text-lg leading-relaxed text-fg/80 md:col-span-7 md:col-start-6">{children}</div>
    </Reveal>
  );
}

async function CaseStudy({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project: p, next } = found;
  const gallery = p.project_images ?? [];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${p.title} — ${p.subtitle}`,
          description: p.short_description,
          url: `${SITE_URL}/work/${p.slug}`,
          ...(p.cover_image ? { image: p.cover_image.startsWith("http") ? p.cover_image : `${SITE_URL}${p.cover_image}` } : {}),
          creator: { "@type": "Organization", name: "VÉLORA Digital Studio" },
          keywords: p.technologies.join(", "),
        }}
      />
      <header className="relative overflow-hidden pt-36 md:pt-48">
        <div className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full blur-[150px]" style={{ background: `${p.accent_color}33` }} aria-hidden="true" />
        <div className="container-x relative">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden="true" /> All work
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <SectionLabel>{categoryLabel(p.category)}</SectionLabel>
            {p.is_concept && <ConceptBadge />}
          </div>
          <h1 className="mt-6 text-display-xl font-medium uppercase">
            <SplitText text={p.title} animateOnMount />
          </h1>
          <Reveal delay={0.25} className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="font-display text-2xl text-fg/90 md:col-span-6 md:text-3xl">{p.subtitle}</p>
            <dl className="grid grid-cols-2 gap-6 text-sm md:col-span-5 md:col-start-8">
              <div>
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">Category</dt>
                <dd className="mt-1.5">{categoryLabel(p.category)}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">Type</dt>
                <dd className="mt-1.5">{p.is_concept ? "Self-initiated concept" : "Client project"}</dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">Technologies</dt>
                <dd className="mt-1.5 text-fg/80">{p.technologies.join(" · ")}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
        {p.cover_image && (
          <div className="container-x mt-14 md:mt-20">
            <ImageReveal className="rounded-3xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line">
                <Image src={p.cover_image} alt={`${p.title} — ${p.subtitle} cover`} fill priority sizes="(min-width: 1400px) 1400px, 100vw" className="object-cover" />
              </div>
            </ImageReveal>
          </div>
        )}
      </header>

      <div className="container-x py-20 md:py-28">
        {p.is_concept && (
          <Reveal className="mb-12 rounded-2xl border border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-fg/80">
            <strong className="font-medium text-accent-3">Concept project.</strong> {p.title} is a self-initiated design exploration created to demonstrate our approach. It is not a paid client engagement and any names, figures or products shown are fictional.
          </Reveal>
        )}
        <Block index="01" title="Introduction"><p>{p.full_description}</p></Block>
        {p.objective && <Block index="02" title="Objective"><p>{p.objective}</p></Block>}
        {p.challenge && <Block index="03" title="The challenge"><p>{p.challenge}</p></Block>}
        {p.solution && <Block index="04" title="Our approach"><p>{p.solution}</p></Block>}
        {p.design_direction && <Block index="05" title="Design direction"><p>{p.design_direction}</p></Block>}
        <Block index="06" title="Technologies used">
          <ul className="flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs uppercase tracking-wider">
                {t}
              </li>
            ))}
          </ul>
        </Block>
        {p.key_features.length > 0 && (
          <Block index="07" title="Key features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.key_features.map((f, i) => (
                <li key={f} className="flex gap-3 rounded-xl border border-line bg-card/40 p-4 text-base">
                  <span className="font-mono text-xs text-accent-3">{String(i + 1).padStart(2, "0")}</span> {f}
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>

      {gallery.length > 0 && (
        <section className="pb-24" aria-label="Project gallery">
          <div className="container-x grid gap-6">
            {gallery.map((g, i) => (
              <ImageReveal key={g.id} className="rounded-3xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line">
                  <Image src={g.image_url} alt={g.alt_text || `${p.title} gallery image ${i + 1}`} fill sizes="(min-width: 1400px) 1400px, 100vw" className="object-cover" />
                </div>
              </ImageReveal>
            ))}
          </div>
        </section>
      )}

      {p.live_url && (
        <div className="container-x pb-20 text-center">
          <ButtonLink href={p.live_url} size="lg" variant="secondary">
            View live preview <ExternalLink className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      )}

      {next && next.slug !== p.slug && (
        <Link href={`/work/${next.slug}`} className="group block border-t border-line" data-cursor="hover">
          <div className="container-x flex flex-col gap-4 py-20 md:flex-row md:items-end md:justify-between md:py-28">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Next project</p>
              <p className="mt-4 font-display text-display-lg font-medium uppercase transition-colors duration-500 group-hover:text-accent-3">{next.title}</p>
              <p className="mt-2 text-muted">{next.subtitle}</p>
            </div>
            <span className="grid size-20 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:bg-fg group-hover:text-ink" aria-hidden="true">
              <ArrowUpRight className="size-7" />
            </span>
          </div>
        </Link>
      )}
      <CTA />
    </article>
  );
}

export default function ProjectPage(props: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CaseStudy params={props.params} />
    </Suspense>
  );
}
