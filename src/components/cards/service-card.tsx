"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { ServiceIcon } from "@/components/icons/service-icon";
import type { Service } from "@/types";

/** Service card with a cursor-following spotlight on hover. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={ref}
      href={`/services/${service.slug}`}
      data-cursor="hover"
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r || !ref.current) return;
        ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/60 p-7 transition-colors duration-500 hover:border-accent/40 md:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(139,92,246,0.16), transparent 60%)" }}
      />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-xl border border-line bg-ink/60 text-accent-3 transition-colors duration-500 group-hover:border-accent/50 group-hover:text-fg">
          <ServiceIcon name={service.icon} className="size-6" />
        </span>
        <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="relative mt-12 font-display text-2xl font-medium tracking-tight md:text-[1.7rem]">{service.title}</h3>
      <p className="relative mt-4 leading-relaxed text-muted">{service.short_description}</p>
      <span className="relative mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium">
        Learn More
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
