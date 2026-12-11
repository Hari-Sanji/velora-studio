"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, ImagePlus, LoaderCircle, Save, X } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import type { Project } from "@/types";
import { PROJECT_CATEGORIES } from "@/config/site";
import { deleteProject, saveProject, type ActionResult } from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import { AdminButton, AdminCard, ConfirmButton, FieldError, Label, Notice } from "./ui";
import { ImageUpload, uploadImage } from "./image-upload";

type GalleryItem = { image_url: string; alt_text: string };

function TextField({ name, label, defaultValue, error, optional, placeholder, onChange }: { name: string; label: string; defaultValue?: string; error?: string; optional?: boolean; placeholder?: string; onChange?: (v: string) => void }) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>{label}</Label>
      <input id={name} name={name} defaultValue={defaultValue} placeholder={placeholder} className="field" aria-invalid={error ? true : undefined} onChange={onChange ? (e) => onChange(e.target.value) : undefined} />
      <FieldError message={error} />
    </div>
  );
}
function AreaField({ name, label, defaultValue, error, rows = 4, hint, optional }: { name: string; label: string; defaultValue?: string; error?: string; rows?: number; hint?: string; optional?: boolean }) {
  return (
    <div>
      <Label htmlFor={name} optional={optional}>{label}</Label>
      <textarea id={name} name={name} defaultValue={defaultValue} rows={rows} className="field resize-y" aria-invalid={error ? true : undefined} />
      {hint && <p className="mt-1.5 text-xs text-subtle">{hint}</p>}
      <FieldError message={error} />
    </div>
  );
}

export function ProjectForm({ project, created }: { project?: Project; created?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [cover, setCover] = useState<string | null>(project?.cover_image ?? null);
  const [gallery, setGallery] = useState<GalleryItem[]>(
    (project?.project_images ?? []).map((g) => ({ image_url: g.image_url, alt_text: g.alt_text })),
  );
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [result, setResult] = useState<ActionResult | null>(created ? { ok: true, message: "Project created" } : null);
  const [pending, start] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fe = result?.fieldErrors ?? {};

  const submit = (publish?: boolean) => {
    const form = formRef.current;
    if (!form) return;
    const fd = new FormData(form);
    const payload = {
      title: fd.get("title"),
      slug: fd.get("slug"),
      category: fd.get("category"),
      subtitle: fd.get("subtitle"),
      is_concept: fd.get("is_concept") === "on",
      short_description: fd.get("short_description"),
      full_description: fd.get("full_description"),
      objective: fd.get("objective"),
      challenge: fd.get("challenge"),
      solution: fd.get("solution"),
      design_direction: fd.get("design_direction"),
      key_features: fd.get("key_features"),
      technologies: fd.get("technologies"),
      cover_image: cover ?? "",
      accent_color: fd.get("accent_color"),
      live_url: fd.get("live_url"),
      featured: fd.get("featured") === "on",
      published: publish ?? fd.get("published") === "on",
      display_order: fd.get("display_order"),
      gallery,
    };
    start(async () => {
      const r = await saveProject(project?.id ?? null, payload);
      if (r) setResult(r);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const addGallery = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploadError(null);
    setUploading(true);
    try {
      for (const f of Array.from(files).slice(0, 10)) {
        const url = await uploadImage(f, "projects");
        setGallery((g) => [...g, { image_url: url, alt_text: "" }]);
      }
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };
  const move = (i: number, d: -1 | 1) =>
    setGallery((g) => {
      const n = [...g];
      const j = i + d;
      if (j < 0 || j >= n.length) return g;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-6"
      noValidate
    >
      {result?.ok && result.message && <Notice>{result.message}</Notice>}
      {result && !result.ok && <Notice tone="error">{result.error}</Notice>}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <AdminCard className="space-y-5 p-6">
            <h2 className="font-display text-lg font-medium">Basics</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <TextField name="title" label="Project name" defaultValue={project?.title} error={fe.title} onChange={(v) => !slugTouched && setSlug(slugify(v))} />
              <div>
                <Label htmlFor="slug">URL slug</Label>
                <div className="flex items-center rounded-xl border border-line bg-white/[0.03] focus-within:border-accent-2">
                  <span className="pl-4 text-sm text-subtle">/work/</span>
                  <input id="slug" name="slug" value={slug} onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }} className="w-full bg-transparent py-3 pr-4 pl-1 focus:outline-none" aria-invalid={fe.slug ? true : undefined} />
                </div>
                <FieldError message={fe.slug} />
              </div>
              <TextField name="subtitle" label="Subtitle" defaultValue={project?.subtitle} placeholder="e.g. Premium Creative Agency Website" error={fe.subtitle} />
              <div>
                <Label htmlFor="category">Category</Label>
                <select id="category" name="category" defaultValue={project?.category ?? "websites"} className="field">
                  {PROJECT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <AreaField name="short_description" label="Short description (cards)" rows={2} defaultValue={project?.short_description} error={fe.short_description} />
          </AdminCard>

          <AdminCard className="space-y-5 p-6">
            <h2 className="font-display text-lg font-medium">Case study</h2>
            <AreaField name="full_description" label="Project introduction" defaultValue={project?.full_description} error={fe.full_description} />
            <AreaField name="objective" label="Objective" rows={3} defaultValue={project?.objective} optional />
            <AreaField name="challenge" label="The challenge" rows={3} defaultValue={project?.challenge} optional />
            <AreaField name="solution" label="Our approach" rows={3} defaultValue={project?.solution} optional />
            <AreaField name="design_direction" label="Design direction" rows={3} defaultValue={project?.design_direction} optional />
            <div className="grid gap-5 md:grid-cols-2">
              <AreaField name="key_features" label="Key features" rows={5} hint="One per line" defaultValue={project?.key_features.join("\n")} />
              <AreaField name="technologies" label="Technology tags" rows={5} hint="One per line or comma-separated" defaultValue={project?.technologies.join("\n")} />
            </div>
          </AdminCard>

          <AdminCard className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-medium">Gallery</h2>
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 text-sm hover:border-accent-2">
                {uploading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <ImagePlus className="size-4" aria-hidden="true" />}
                {uploading ? "Uploading…" : "Add images"}
                <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" onChange={(e) => { addGallery(e.target.files); e.target.value = ""; }} disabled={uploading} />
              </label>
            </div>
            {uploadError && <Notice tone="error">{uploadError}</Notice>}
            {gallery.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">No gallery images yet.</p>
            ) : (
              <ul className="space-y-3">
                {gallery.map((g, i) => (
                  <li key={g.image_url} className="flex items-center gap-4 rounded-xl border border-line p-3">
                    <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg bg-ink">
                      <Image src={g.image_url} alt="" fill sizes="112px" className="object-cover" />
                    </div>
                    <input
                      value={g.alt_text}
                      onChange={(e) => setGallery((all) => all.map((x, j) => (j === i ? { ...x, alt_text: e.target.value } : x)))}
                      placeholder="Describe this image (alt text)"
                      className="field"
                      aria-label={`Alt text for image ${i + 1}`}
                    />
                    <div className="flex shrink-0 gap-1">
                      <button type="button" onClick={() => move(i, -1)} className="grid size-8 place-items-center rounded-full border border-line hover:border-line-strong" aria-label="Move up"><ArrowUp className="size-3.5" /></button>
                      <button type="button" onClick={() => move(i, 1)} className="grid size-8 place-items-center rounded-full border border-line hover:border-line-strong" aria-label="Move down"><ArrowDown className="size-3.5" /></button>
                      <button type="button" onClick={() => setGallery((all) => all.filter((_, j) => j !== i))} className="grid size-8 place-items-center rounded-full border border-line hover:border-danger hover:text-danger" aria-label="Remove image"><X className="size-3.5" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </div>

        <div className="space-y-6">
          <AdminCard className="space-y-4 p-6">
            <h2 className="font-display text-lg font-medium">Publishing</h2>
            <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-4 text-sm">
              <span>Published <span className="block text-xs text-muted">Visible on the public site</span></span>
              <input type="checkbox" name="published" defaultChecked={project?.published ?? false} className="size-5 accent-[#8b5cf6]" />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-4 text-sm">
              <span>Featured <span className="block text-xs text-muted">Shown on the homepage</span></span>
              <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} className="size-5 accent-[#8b5cf6]" />
            </label>
            <label className="flex items-center justify-between gap-3 rounded-xl border border-line p-4 text-sm">
              <span>Concept project <span className="block text-xs text-muted">Labels it as self-initiated, not client work</span></span>
              <input type="checkbox" name="is_concept" defaultChecked={project?.is_concept ?? false} className="size-5 accent-[#8b5cf6]" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="display_order">Order</Label>
                <input id="display_order" name="display_order" type="number" min={0} max={999} defaultValue={project?.display_order ?? 0} className="field" />
              </div>
              <div>
                <Label htmlFor="accent_color">Accent</Label>
                <input id="accent_color" name="accent_color" type="color" defaultValue={project?.accent_color ?? "#8B5CF6"} className="h-[50px] w-full cursor-pointer rounded-xl border border-line bg-transparent p-1" />
              </div>
            </div>
            <TextField name="live_url" label="Live preview link" optional defaultValue={project?.live_url ?? ""} placeholder="https://" error={fe.live_url} />
            <div className="flex flex-wrap gap-2 pt-2">
              <AdminButton type="submit" loading={pending}><Save className="size-4" aria-hidden="true" /> Save</AdminButton>
              {!project?.published && <AdminButton type="button" variant="secondary" onClick={() => submit(true)} disabled={pending}>Save &amp; publish</AdminButton>}
            </div>
          </AdminCard>

          <AdminCard className="p-6">
            <h2 className="mb-4 font-display text-lg font-medium">Cover image</h2>
            <ImageUpload value={cover} onChange={setCover} folder="projects" label="Cover image" />
          </AdminCard>

          {project && (
            <AdminCard className="space-y-3 p-6">
              <h2 className="font-display text-lg font-medium">Danger zone</h2>
              <p className="text-sm text-muted">Deleting removes the project and its gallery permanently.</p>
              <div className="flex flex-wrap gap-2">
                <ConfirmButton label="Delete project" onConfirm={() => deleteProject(project.id)} />
                {project.published && <Link href={`/work/${project.slug}`} target="_blank" className="inline-flex h-10 items-center rounded-full px-4 text-sm text-muted hover:text-fg">View live →</Link>}
              </div>
            </AdminCard>
          )}
        </div>
      </div>
    </form>
  );
}
