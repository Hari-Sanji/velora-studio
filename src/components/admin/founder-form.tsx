"use client";
import { useActionState, useState } from "react";
import type { Founder } from "@/types";
import { deleteFounder, saveFounder } from "@/app/admin/actions";
import { AdminCard, ConfirmButton, FieldError, Label, Notice, SubmitButton } from "./ui";
import { ImageUpload } from "./image-upload";

export function FounderForm({ founder }: { founder?: Founder }) {
  const [state, action] = useActionState(saveFounder.bind(null, founder?.id ?? null), null);
  const [photo, setPhoto] = useState<string | null>(founder?.profile_image ?? null);
  const fe = state?.fieldErrors ?? {};
  const s = founder?.social_links ?? {};
  const id = (n: string) => `${founder?.id ?? "new"}-${n}`;

  return (
    <AdminCard className="p-6">
      <form action={action} className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <div>
          <ImageUpload value={photo} onChange={setPhoto} folder="founders" label="Profile photo" aspect="aspect-square" name="profile_image" />
        </div>
        <div className="space-y-5">
          {state?.ok && state.message && <Notice>{state.message}</Notice>}
          {state && !state.ok && <Notice tone="error">{state.error}</Notice>}
          <div className="grid gap-5 md:grid-cols-3">
            <div className="md:col-span-1">
              <Label htmlFor={id("full_name")}>Name</Label>
              <input id={id("full_name")} name="full_name" defaultValue={founder?.full_name} className="field" required />
              <FieldError message={fe.full_name} />
            </div>
            <div>
              <Label htmlFor={id("designation")}>Designation</Label>
              <input id={id("designation")} name="designation" defaultValue={founder?.designation ?? "Co-Founder"} className="field" />
            </div>
            <div>
              <Label htmlFor={id("display_order")}>Order</Label>
              <input id={id("display_order")} name="display_order" type="number" min={0} max={99} defaultValue={founder?.display_order ?? 0} className="field" />
            </div>
          </div>
          <div>
            <Label htmlFor={id("biography")}>Introduction</Label>
            <textarea id={id("biography")} name="biography" rows={4} defaultValue={founder?.biography} className="field resize-y" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor={id("skills")}>Skills</Label>
              <textarea id={id("skills")} name="skills" rows={3} defaultValue={founder?.skills.join("\n")} className="field resize-y" placeholder="One per line" />
            </div>
            <div>
              <Label htmlFor={id("responsibilities")}>Areas of responsibility</Label>
              <textarea id={id("responsibilities")} name="responsibilities" rows={3} defaultValue={founder?.responsibilities.join("\n")} className="field resize-y" placeholder="One per line" />
            </div>
          </div>
          <fieldset className="grid gap-4 md:grid-cols-3">
            <legend className="mb-3 text-sm text-fg/90">Social links</legend>
            {(["linkedin", "instagram", "github", "x", "website"] as const).map((k) => (
              <div key={k}>
                <label htmlFor={id(k)} className="mb-1.5 block text-xs capitalize text-muted">{k === "x" ? "X (Twitter)" : k}</label>
                <input id={id(k)} name={k} defaultValue={s[k] ?? ""} placeholder="https://" className="field" />
                <FieldError message={fe[k]} />
              </div>
            ))}
          </fieldset>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
            <SubmitButton>{founder ? "Save profile" : "Add profile"}</SubmitButton>
            {founder && <ConfirmButton label="Remove" onConfirm={() => deleteFounder(founder.id)} />}
          </div>
        </div>
      </form>
    </AdminCard>
  );
}
