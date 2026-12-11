import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { categoryLabel } from "@/config/site";
import { ConceptBadge } from "@/components/ui/tag";
import { cn } from "@/lib/utils";
import { ImageReveal } from "@/components/animations/image-reveal";

export function ProjectCard({
  project,
  index,
  aspect = "aspect-[16/10]",
  priority = false,
  className,
}: {
  project: Project;
  index?: number;
  aspect?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article className={cn("group relative", className)}>
      <Link href={`/work/${project.slug}`} className="block focus-visible:outline-none" data-cursor="hover" aria-label={`View project: ${project.title} — ${project.subtitle}`}>
        <ImageReveal className="rounded-2xl">
        <div className={cn("relative overflow-hidden rounded-2xl border border-line bg-card", aspect)}>
          {project.cover_image ? (
            <Image
              src={project.cover_image}
              alt={`${project.title} — ${project.subtitle} cover`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 70% 30%, ${project.accent_color}55, transparent 60%)` }} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
          <div className="absolute top-4 left-4 flex gap-2">{project.is_concept && <ConceptBadge />}</div>
          <span className="absolute right-4 bottom-4 grid size-12 translate-y-3 place-items-center rounded-full bg-fg text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" aria-hidden="true">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        </ImageReveal>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent-3">
              {typeof index === "number" && <span className="mr-3 text-subtle">{String(index + 1).padStart(2, "0")}</span>}
              {categoryLabel(project.category)}
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-tight md:text-3xl">
              {project.title} <span className="text-muted">— {project.subtitle}</span>
            </h3>
            <p className="mt-2 max-w-xl text-muted">{project.short_description}</p>
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-wider text-muted">
              {t}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-fg/90">
          View Project
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
