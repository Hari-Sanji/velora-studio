"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { PROJECT_TYPES } from "@/config/site";
import { inquiryFormSchema, type InquiryFormValues } from "@/lib/validation/inquiry";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  label,
  name,
  error,
  optional,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: FieldError;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="flex items-baseline justify-between text-sm text-fg/90">
        <span>
          {label}
          {!optional && <span className="text-accent-2" aria-hidden="true"> *</span>}
        </span>
        {optional && <span className="font-mono text-[0.65rem] uppercase tracking-wider text-subtle">Optional</span>}
      </label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="text-xs text-subtle">{hint}</p>}
      {error?.message && (
        <p id={`${name}-error`} className="flex items-center gap-1.5 text-xs text-danger" role="alert">
          <CircleAlert className="size-3.5" aria-hidden="true" /> {error.message}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({ budgetOptions, timelineOptions }: { budgetOptions: string[]; timelineOptions: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef<number | null>(null);
  const submissionId = useRef<string | null>(null);
  const formId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    mode: "onTouched",
    defaultValues: { project_type: undefined, estimated_budget: "", preferred_timeline: "", website: "" },
  });

  const markStarted = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  const aria = (name: keyof InquiryFormValues, hint = false) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : hint ? `${name}-hint` : undefined,
  });

  const onSubmit = async (values: InquiryFormValues) => {
    if (status === "submitting") return;
    setStatus("submitting");
    setMessage("");
    submissionId.current ??= crypto.randomUUID();
    // Runs in the submit event handler (not during render). Users always focus a field or the
    // submit button first, which records startedAt; bots that never focus fail the time check.
    // eslint-disable-next-line react-hooks/purity
    const started = startedAt.current ?? Date.now();
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, started_at: started, submission_id: submissionId.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && body.ok) {
        setStatus("success");
        reset();
        submissionId.current = null;
        startedAt.current = null;
        return;
      }
      if (body.fieldErrors) {
        for (const [k, v] of Object.entries(body.fieldErrors)) {
          if (k in inquiryFormSchema.shape) setError(k as keyof InquiryFormValues, { message: v });
        }
      }
      setStatus("error");
      setMessage(body.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Check your connection and try again.");
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-accent/30 bg-card/70 p-10 text-center md:p-16"
            role="status"
            aria-live="polite"
          >
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent/15 text-accent-3 ring-1 ring-accent/40">
              <CircleCheck className="size-8" aria-hidden="true" />
            </span>
            <h2 className="mt-8 font-display text-3xl font-medium md:text-4xl">Thank you — we&apos;ve got it.</h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
              Your project inquiry has been received. We&apos;ll review the details and get back to you to discuss next steps.
            </p>
            <div className="mt-10 flex justify-center">
              <Button variant="secondary" onClick={() => setStatus("idle")}>
                Send another inquiry
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            id={formId}
            noValidate
            // eslint-disable-next-line react-hooks/refs -- refs are only read inside the submit handler
            onSubmit={handleSubmit(onSubmit)}
            onFocus={markStarted}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-3xl border border-line bg-card/50 p-6 sm:p-8 md:p-12"
            aria-describedby={status === "error" ? `${formId}-error` : undefined}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full name" name="full_name" error={errors.full_name}>
                <input className="field" autoComplete="name" placeholder="Your name" {...aria("full_name")} {...register("full_name")} />
              </Field>
              <Field label="Email address" name="email" error={errors.email}>
                <input className="field" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" {...aria("email")} {...register("email")} />
              </Field>
              <Field label="Company / business name" name="company_name" optional error={errors.company_name}>
                <input className="field" autoComplete="organization" placeholder="Your business" {...aria("company_name")} {...register("company_name")} />
              </Field>
              <Field label="Project type" name="project_type" error={errors.project_type}>
                <select className="field" defaultValue="" {...aria("project_type")} {...register("project_type")}>
                  <option value="" disabled>
                    Select a project type
                  </option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Project description" name="description" error={errors.description} hint="What are you building, who is it for, and what should it achieve?">
                  <textarea className="field min-h-40 resize-y" placeholder="Tell us about your idea…" {...aria("description", true)} {...register("description")} />
                </Field>
              </div>
              <Field label="Estimated budget" name="estimated_budget" error={errors.estimated_budget} hint="A rough range helps us recommend the right approach.">
                <select className="field" defaultValue="" {...aria("estimated_budget", true)} {...register("estimated_budget")}>
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgetOptions.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred timeline" name="preferred_timeline" error={errors.preferred_timeline}>
                <select className="field" defaultValue="" {...aria("preferred_timeline")} {...register("preferred_timeline")}>
                  <option value="" disabled>
                    Select a timeline
                  </option>
                  {timelineOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Reference website" name="reference_url" optional error={errors.reference_url} hint="A site you like the look or feel of.">
                  <input className="field" type="text" inputMode="url" autoComplete="url" placeholder="example.com" {...aria("reference_url", true)} {...register("reference_url")} />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Additional information" name="additional_information" optional error={errors.additional_information}>
                  <textarea className="field min-h-28 resize-y" placeholder="Anything else we should know?" {...aria("additional_information")} {...register("additional_information")} />
                </Field>
              </div>
              {/* Honeypot: hidden from people and assistive tech, tempting for bots */}
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
              </div>
            </div>

            <AnimatePresence>
              {status === "error" && message && (
                <motion.p
                  id={`${formId}-error`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-red-200"
                  role="alert"
                >
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {message}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-8 flex flex-col-reverse gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-md text-xs leading-relaxed text-subtle">
                By sending this form you agree to us using your details to respond to your inquiry, as described in our{" "}
                <a href="/privacy" className="underline underline-offset-2 hover:text-fg">Privacy Policy</a>. Any budget shared is an estimate, not a quote.
              </p>
              <Button type="submit" size="lg" disabled={status === "submitting"} aria-busy={status === "submitting"} className={cn(status === "submitting" && "cursor-wait")} arrow={status !== "submitting"}>
                {status === "submitting" ? (
                  <span className="inline-flex items-center gap-2">
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </span>
                ) : (
                  "Send inquiry"
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
