"use client";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { PROJECT_CATEGORIES } from "@/config/site";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

export function WorkGrid({ projects, cards }: { projects: Project[]; cards: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [projects]);
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const filters: { value: Filter; label: string }[] = [{ value: "all", label: "All" }, ...PROJECT_CATEGORIES];

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "relative rounded-full border px-5 py-2.5 text-sm transition-colors",
              filter === f.value ? "border-transparent text-ink" : "border-line text-muted hover:border-line-strong hover:text-fg",
            )}
          >
            {filter === f.value && <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">
              {f.label} <span className={cn("ml-1 font-mono text-xs", filter === f.value ? "text-ink/60" : "text-subtle")}>{counts[f.value] ?? 0}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-2" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={cn(i % 2 === 1 && "md:mt-32")}
            >
              {cards[p.id]}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visible.length === 0 && (
        <p className="mt-16 rounded-2xl border border-dashed border-line p-12 text-center text-muted">No projects in this category yet — check back soon.</p>
      )}
    </LayoutGroup>
  );
}
