import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-muted", className)}>
      {children}
    </span>
  );
}

export function ConceptBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent-3 ring-1 ring-accent/40 backdrop-blur",
        className,
      )}
      title="A self-initiated design concept, not paid client work"
    >
      <span className="size-1.5 rounded-full bg-accent-2" aria-hidden="true" />
      Concept project
    </span>
  );
}
