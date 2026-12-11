"use client";
import { useActionState, useRef, useState, useTransition } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { INQUIRY_STATUSES } from "@/config/site";
import { addInquiryNote, deleteInquiry, deleteInquiryNote, updateInquiryStatus } from "@/app/admin/actions";
import { ConfirmButton, Notice, SubmitButton } from "./ui";

export function StatusSelect({ id, status }: { id: string; status: string }) {
  const [value, setValue] = useState(status);
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <div>
      <label htmlFor="status" className="mb-2 block text-sm text-fg/90">Status</label>
      <div className="relative">
        <select
          id="status"
          className="field"
          value={value}
          disabled={pending}
          onChange={(e) => {
            const next = e.target.value;
            const prev = value;
            setValue(next);
            start(async () => {
              const r = await updateInquiryStatus(id, next);
              if (!r.ok) setValue(prev);
              setMsg({ ok: r.ok, text: r.ok ? "Status updated" : r.error ?? "Failed" });
            });
          }}
        >
          {INQUIRY_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        {pending && <LoaderCircle className="absolute top-1/2 right-10 size-4 -translate-y-1/2 animate-spin text-muted" aria-hidden="true" />}
      </div>
      {msg && <p className={`mt-2 text-xs ${msg.ok ? "text-success" : "text-danger"}`} role="status">{msg.text}</p>}
    </div>
  );
}

export function NoteForm({ inquiryId }: { inquiryId: string }) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(async (prev: Awaited<ReturnType<typeof addInquiryNote>> | null, fd: FormData) => {
    const r = await addInquiryNote(inquiryId, prev, fd);
    if (r.ok) ref.current?.reset();
    return r;
  }, null);
  return (
    <form ref={ref} action={action} className="space-y-3">
      <label htmlFor="note" className="sr-only">Add an internal note</label>
      <textarea id="note" name="note" rows={3} placeholder="Add an internal note (only visible to admins)…" className="field resize-y" />
      {state && !state.ok && <Notice tone="error">{state.error}</Notice>}
      <SubmitButton variant="secondary">Add note</SubmitButton>
    </form>
  );
}

export function DeleteNote({ id }: { id: string }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" onClick={() => start(async () => void (await deleteInquiryNote(id)))} className="text-subtle hover:text-danger" aria-label="Delete note" disabled={pending}>
      {pending ? <LoaderCircle className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
    </button>
  );
}

export function DeleteInquiry({ id }: { id: string }) {
  return <ConfirmButton label="Delete inquiry" confirmLabel="Click again to delete permanently" onConfirm={() => deleteInquiry(id)} />;
}
