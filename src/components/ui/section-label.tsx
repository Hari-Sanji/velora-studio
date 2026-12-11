import { cn } from "@/lib/utils";

export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent-3", className)}>
      {index && <span className="text-subtle">{index}</span>}
      <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
