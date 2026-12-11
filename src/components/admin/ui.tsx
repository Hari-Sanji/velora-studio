"use client";
import { useFormStatus } from "react-dom";
import { LoaderCircle, Trash2 } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { INQUIRY_STATUSES } from "@/config/site";

export function AdminCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border border-line bg-card/50", className)}>{children}</div>;
}

export function PageTitle({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight md:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const s = INQUIRY_STATUSES.find((x) => x.value === status);
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset", s?.tone)}>{s?.label ?? status}</span>;
}

export function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex justify-between text-sm text-fg/90">
      {children}
      {optional && <span className="text-xs text-subtle">Optional</span>}
    </label>
  );
}

export function FieldError({ message, id }: { message?: string; id?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-danger" role="alert">
      {message}
    </p>
  );
}

const btn = {
  primary: "bg-fg text-ink hover:bg-accent-3",
  secondary: "border border-line-strong text-fg hover:border-accent-2 hover:bg-white/[0.04]",
  danger: "border border-danger/40 text-red-300 hover:bg-danger/10",
  ghost: "text-muted hover:text-fg hover:bg-white/5",
};

export function AdminButton({
  variant = "primary",
  className,
  loading,
  children,
  ...rest
}: React.ComponentProps<"button"> & { variant?: keyof typeof btn; loading?: boolean }) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        btn[variant],
        className,
      )}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function SubmitButton({ children, variant = "primary", className }: { children: React.ReactNode; variant?: keyof typeof btn; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <AdminButton type="submit" variant={variant} loading={pending} className={className}>
      {children}
    </AdminButton>
  );
}

/** Two-step destructive button: first click arms it, second click confirms. */
export function ConfirmButton({
  onConfirm,
  label = "Delete",
  confirmLabel = "Click again to confirm",
  className,
}: {
  onConfirm: () => Promise<unknown> | void;
  label?: string;
  confirmLabel?: string;
  className?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [pending, start] = useTransition();
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <AdminButton
      type="button"
      variant="danger"
      loading={pending}
      className={cn(armed && "bg-danger/20 text-red-200", className)}
      onClick={() => (armed ? start(async () => void (await onConfirm())) : setArmed(true))}
      aria-live="polite"
    >
      {!pending && <Trash2 className="size-4" aria-hidden="true" />}
      {armed ? confirmLabel : label}
    </AdminButton>
  );
}

export function Notice({ tone = "success", children }: { tone?: "success" | "error"; children: React.ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl px-4 py-3 text-sm",
        tone === "success" ? "border border-success/30 bg-success/10 text-emerald-200" : "border border-danger/30 bg-danger/10 text-red-200",
      )}
    >
      {children}
    </p>
  );
}

export function Toggle({ name, defaultChecked, label, description }: { name: string; defaultChecked?: boolean; label: string; description?: string }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-line p-4 hover:border-line-strong">
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
        <span className="h-6 w-11 rounded-full bg-white/10 transition-colors peer-checked:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-accent-2" />
        <span className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
