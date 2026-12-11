import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { FALLBACK_FOUNDERS, FALLBACK_PROJECTS, FALLBACK_SERVICES, FALLBACK_SETTINGS } from "@/content/fallback";
import type { Founder, Project, Service, SiteSettings } from "@/types";

/*
 * Public, cacheable reads. Every function:
 *  - uses the cookie-less publishable-key client (RLS applies: only published/active rows)
 *  - is tagged so admin edits can refresh it instantly (updateTag)
 *  - falls back to built-in content if the database can't be reached,
 *    with a short cache life so real data returns quickly.
 */

export const TAGS = {
  projects: "projects",
  services: "services",
  founders: "founders",
  settings: "settings",
} as const;

const PROJECT_FIELDS =
  "id,title,slug,category,subtitle,is_concept,short_description,full_description,objective,challenge,solution,design_direction,key_features,technologies,cover_image,accent_color,live_url,featured,published,display_order,created_at,updated_at";

function logFallback(what: string, error: unknown) {
  const msg = error instanceof Error ? error.message : ((error as { message?: string })?.message ?? String(error));
  console.warn(`[data] Using built-in ${what} (database unavailable: ${msg})`);
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  const supabase = createPublicClient();
  try {
    if (!supabase) throw new Error("Supabase not configured");
    const { data, error } = await supabase.from("site_settings").select("setting_key,setting_value");
    if (error) throw error;
    const merged = structuredClone(FALLBACK_SETTINGS) as unknown as Record<string, Record<string, unknown>>;
    for (const row of data ?? []) {
      if (row.setting_key in merged && row.setting_value && typeof row.setting_value === "object") {
        merged[row.setting_key] = { ...merged[row.setting_key], ...(row.setting_value as Record<string, unknown>) };
      }
    }
    cacheLife("hours");
    return merged as unknown as SiteSettings;
  } catch (e) {
    logFallback("settings", e);
    cacheLife("minutes");
    return FALLBACK_SETTINGS;
  }
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(TAGS.services);
  const supabase = createPublicClient();
  try {
    if (!supabase) throw new Error("Supabase not configured");
    const { data, error } = await supabase.from("services").select("*").eq("active", true).order("display_order");
    if (error) throw error;
    cacheLife("hours");
    return data?.length ? (data as Service[]) : FALLBACK_SERVICES;
  } catch (e) {
    logFallback("services", e);
    cacheLife("minutes");
    return FALLBACK_SERVICES;
  }
}

export async function getService(slug: string): Promise<Service | null> {
  "use cache";
  cacheTag(TAGS.services);
  cacheLife("hours");
  const all = await getServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(TAGS.projects);
  const supabase = createPublicClient();
  try {
    if (!supabase) throw new Error("Supabase not configured");
    const { data, error } = await supabase
      .from("projects")
      .select(`${PROJECT_FIELDS},project_images(id,project_id,image_url,alt_text,display_order)`)
      .eq("published", true)
      .order("display_order")
      .order("created_at", { ascending: false });
    if (error) throw error;
    cacheLife("hours");
    return ((data ?? []) as Project[]).map((p) => ({
      ...p,
      project_images: [...(p.project_images ?? [])].sort((a, b) => a.display_order - b.display_order),
    }));
  } catch (e) {
    logFallback("projects", e);
    cacheLife("minutes");
    return FALLBACK_PROJECTS;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(TAGS.projects);
  cacheLife("hours");
  const all = await getProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, 6);
}

export async function getProject(slug: string): Promise<{ project: Project; next: Project | null } | null> {
  "use cache";
  cacheTag(TAGS.projects);
  cacheLife("hours");
  const all = await getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;
  return { project: all[index], next };
}

export async function getFounders(): Promise<Founder[]> {
  "use cache";
  cacheTag(TAGS.founders);
  const supabase = createPublicClient();
  try {
    if (!supabase) throw new Error("Supabase not configured");
    const { data, error } = await supabase.from("profiles").select("*").order("display_order");
    if (error) throw error;
    cacheLife("hours");
    return data?.length ? (data as Founder[]) : FALLBACK_FOUNDERS;
  } catch (e) {
    logFallback("founders", e);
    cacheLife("minutes");
    return FALLBACK_FOUNDERS;
  }
}

/** Current year, cached so it can live in the static shell. */
export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
