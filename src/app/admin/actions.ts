"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { createSessionClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/auth";
import { TAGS } from "@/lib/data/public";
import { founderSchema, galleryItemSchema, noteSchema, projectSchema, statusSchema } from "@/lib/validation/admin";
import { isAllowedImageUrl } from "@/lib/security/upload";

export type ActionResult = { ok: boolean; error?: string; message?: string; id?: string; fieldErrors?: Record<string, string> };

const uuid = z.string().uuid();
const flatten = (e: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const i of e.issues) {
    const k = String(i.path[0] ?? "form");
    out[k] ??= i.message;
  }
  return out;
};

// ───────────────────────────── Auth ─────────────────────────────
const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(6, "Enter your password").max(200),
});

export async function signIn(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { ok: false, error: "Please enter your email and password.", fieldErrors: flatten(parsed.error) };

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) {
    const unreachable = error && (error.name === "AuthRetryableFetchError" || !error.status || error.status >= 500);
    return { ok: false, error: unreachable ? "Couldn't reach the sign-in service. Please try again in a moment." : "Incorrect email or password." };
  }
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id", data.user.id).maybeSingle();
  if (!admin) {
    await supabase.auth.signOut();
    return { ok: false, error: "This account doesn't have admin access." };
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ───────────────────────────── Inquiries ─────────────────────────────
export async function updateInquiryStatus(id: string, status: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const pid = uuid.safeParse(id);
  const ps = statusSchema.safeParse(status);
  if (!pid.success || !ps.success) return { ok: false, error: "Invalid status." };
  const { error } = await supabase.from("inquiries").update({ status: ps.data }).eq("id", pid.data);
  if (error) return { ok: false, error: "Couldn't update the status." };
  refresh();
  return { ok: true, message: "Status updated" };
}

export async function addInquiryNote(inquiryId: string, _prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const { supabase, user } = await requireAdmin();
  const pid = uuid.safeParse(inquiryId);
  const parsed = noteSchema.safeParse({ note: formData.get("note") });
  if (!pid.success) return { ok: false, error: "Invalid inquiry." };
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message };
  const { error } = await supabase.from("inquiry_notes").insert({ inquiry_id: pid.data, note: parsed.data.note, author_id: user.id });
  if (error) return { ok: false, error: "Couldn't save the note." };
  refresh();
  return { ok: true, message: "Note added" };
}

export async function deleteInquiryNote(noteId: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const pid = uuid.safeParse(noteId);
  if (!pid.success) return { ok: false, error: "Invalid note." };
  const { error } = await supabase.from("inquiry_notes").delete().eq("id", pid.data);
  if (error) return { ok: false, error: "Couldn't delete the note." };
  refresh();
  return { ok: true };
}

export async function deleteInquiry(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const pid = uuid.safeParse(id);
  if (!pid.success) return { ok: false, error: "Invalid inquiry." };
  const { error } = await supabase.from("inquiries").delete().eq("id", pid.data);
  if (error) return { ok: false, error: "Couldn't delete the inquiry." };
  redirect("/admin/inquiries?deleted=1");
}

// ───────────────────────────── Projects ─────────────────────────────
const projectPayload = projectSchema.extend({ gallery: z.array(galleryItemSchema).max(24).default([]) });

export async function saveProject(id: string | null, payload: unknown): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (id && !uuid.safeParse(id).success) return { ok: false, error: "Invalid project." };
  const parsed = projectPayload.safeParse(payload);
  if (!parsed.success) return { ok: false, error: "Please fix the highlighted fields.", fieldErrors: flatten(parsed.error) };
  const { gallery, ...project } = parsed.data;

  if (!isAllowedImageUrl(project.cover_image) || gallery.some((g) => !isAllowedImageUrl(g.image_url))) {
    return { ok: false, error: "Images must be uploaded through the dashboard." };
  }

  let projectId = id;
  if (id) {
    const { error } = await supabase.from("projects").update(project).eq("id", id);
    if (error) return { ok: false, error: error.code === "23505" ? "That slug is already used by another project." : "Couldn't save the project.", fieldErrors: error.code === "23505" ? { slug: "Slug already in use" } : undefined };
  } else {
    const { data, error } = await supabase.from("projects").insert(project).select("id").single();
    if (error || !data) return { ok: false, error: error?.code === "23505" ? "That slug is already used by another project." : "Couldn't create the project.", fieldErrors: error?.code === "23505" ? { slug: "Slug already in use" } : undefined };
    projectId = data.id;
  }

  // Replace gallery
  const { error: delErr } = await supabase.from("project_images").delete().eq("project_id", projectId!);
  if (delErr) return { ok: false, error: "Project saved, but the gallery couldn't be updated." };
  if (gallery.length) {
    const rows = gallery.map((g, i) => ({ project_id: projectId!, image_url: g.image_url, alt_text: g.alt_text, display_order: i + 1 }));
    const { error: insErr } = await supabase.from("project_images").insert(rows);
    if (insErr) return { ok: false, error: "Project saved, but the gallery couldn't be updated." };
  }

  updateTag(TAGS.projects);
  if (!id) redirect(`/admin/projects/${projectId}?created=1`);
  return { ok: true, id: projectId!, message: project.published ? "Saved and published" : "Draft saved" };
}

export async function toggleProject(id: string, field: "published" | "featured", value: boolean): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!uuid.safeParse(id).success || !["published", "featured"].includes(field)) return { ok: false, error: "Invalid request." };
  const { error } = await supabase.from("projects").update({ [field]: Boolean(value) }).eq("id", id);
  if (error) return { ok: false, error: "Couldn't update the project." };
  updateTag(TAGS.projects);
  return { ok: true };
}

export async function deleteProject(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!uuid.safeParse(id).success) return { ok: false, error: "Invalid project." };
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete the project." };
  updateTag(TAGS.projects);
  redirect("/admin/projects?deleted=1");
}

// ───────────────────────────── Founders ─────────────────────────────
export async function saveFounder(id: string | null, _prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (id && !uuid.safeParse(id).success) return { ok: false, error: "Invalid profile." };
  const parsed = founderSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "Please fix the highlighted fields.", fieldErrors: flatten(parsed.error) };
  const { instagram, linkedin, github, x, website, ...rest } = parsed.data;
  if (!isAllowedImageUrl(rest.profile_image)) return { ok: false, error: "Upload the photo through the dashboard." };
  const social_links = Object.fromEntries(Object.entries({ instagram, linkedin, github, x, website }).filter(([, v]) => v));
  const row = { ...rest, social_links };

  const res = id ? await supabase.from("profiles").update(row).eq("id", id) : await supabase.from("profiles").insert(row);
  if (res.error) return { ok: false, error: "Couldn't save the profile." };
  updateTag(TAGS.founders);
  return { ok: true, message: id ? "Profile saved" : "Profile added" };
}

export async function deleteFounder(id: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  if (!uuid.safeParse(id).success) return { ok: false, error: "Invalid profile." };
  const { error } = await supabase.from("profiles").delete().eq("id", id);
  if (error) return { ok: false, error: "Couldn't delete the profile." };
  updateTag(TAGS.founders);
  return { ok: true };
}

// ───────────────────────────── Settings ─────────────────────────────
const text = (max: number) => z.string().trim().max(max).default("");
const optUrl = z
  .string()
  .trim()
  .max(500)
  .default("")
  .refine((v) => !v || /^https?:\/\/\S+$/i.test(v), "Enter a full URL starting with https://");
const list = z
  .string()
  .default("")
  .transform((v) =>
    v
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 12),
  );

const settingsSchema = z.object({
  agency_name: text(120).pipe(z.string().min(1, "Agency name is required")),
  short_name: text(40),
  tagline: text(200),
  logo_url: z.string().trim().max(1000).default(""),
  availability_enabled: z.string().optional().transform((v) => v === "on"),
  availability_label: text(80),
  contact_email: z
    .string()
    .trim()
    .max(254)
    .default("")
    .refine((v) => !v || z.email().safeParse(v).success, "Enter a valid email"),
  contact_whatsapp: text(30).refine((v) => !v || /^[+\d\s()-]{7,30}$/.test(v), "Use digits with country code, e.g. +91 98765 43210"),
  contact_location: text(120),
  social_instagram: optUrl,
  social_linkedin: optUrl,
  social_github: optUrl,
  social_x: optUrl,
  seo_title: text(120),
  seo_description: text(300),
  footer_description: text(400),
  budget_options: list,
  timeline_options: list,
});

export async function saveSettings(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const { supabase } = await requireAdmin();
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "Please fix the highlighted fields.", fieldErrors: flatten(parsed.error) };
  const s = parsed.data;
  if (s.logo_url && !isAllowedImageUrl(s.logo_url)) return { ok: false, error: "Upload the logo through the dashboard." };
  if (!s.budget_options.length || !s.timeline_options.length) return { ok: false, error: "Add at least one budget and one timeline option." };

  const rows = [
    { setting_key: "general", setting_value: { agency_name: s.agency_name, short_name: s.short_name || "VÉLORA", tagline: s.tagline, logo_url: s.logo_url } },
    { setting_key: "availability", setting_value: { enabled: s.availability_enabled, label: s.availability_label || "Available for select projects" } },
    { setting_key: "contact", setting_value: { email: s.contact_email, whatsapp: s.contact_whatsapp, location: s.contact_location } },
    { setting_key: "social", setting_value: { instagram: s.social_instagram, linkedin: s.social_linkedin, github: s.social_github, x: s.social_x } },
    { setting_key: "seo", setting_value: { title: s.seo_title, description: s.seo_description } },
    { setting_key: "footer", setting_value: { description: s.footer_description } },
    { setting_key: "inquiry", setting_value: { budget_options: s.budget_options, timeline_options: s.timeline_options } },
  ];
  const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "setting_key" });
  if (error) return { ok: false, error: "Couldn't save settings." };
  updateTag(TAGS.settings);
  return { ok: true, message: "Settings saved" };
}
