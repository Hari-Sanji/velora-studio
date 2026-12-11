"use client";
import { useOptimistic, useTransition } from "react";
import { Eye, EyeOff, Star } from "lucide-react";
import { toggleProject } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

export function ProjectToggles({ id, published, featured }: { id: string; published: boolean; featured: boolean }) {
  const [state, setState] = useOptimistic({ published, featured });
  const [, start] = useTransition();
  const flip = (field: "published" | "featured") =>
    start(async () => {
      setState((s) => ({ ...s, [field]: !s[field] }));
      await toggleProject(id, field, !state[field]);
    });
  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => flip("published")} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs ring-1 ring-inset transition-colors", state.published ? "bg-success/10 text-emerald-300 ring-success/30" : "text-muted ring-line hover:text-fg")} aria-pressed={state.published}>
        {state.published ? <Eye className="size-3.5" aria-hidden="true" /> : <EyeOff className="size-3.5" aria-hidden="true" />}
        {state.published ? "Published" : "Draft"}
      </button>
      <button type="button" onClick={() => flip("featured")} className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs ring-1 ring-inset transition-colors", state.featured ? "bg-amber-400/10 text-amber-300 ring-amber-400/30" : "text-muted ring-line hover:text-fg")} aria-pressed={state.featured} aria-label="Featured on homepage">
        <Star className={cn("size-3.5", state.featured && "fill-current")} aria-hidden="true" />
        Featured
      </button>
    </div>
  );
}
