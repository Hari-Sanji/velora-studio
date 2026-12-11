import { z } from "zod";

const lines = z
  .string()
  .optional()
  .transform((v) =>
    (v ?? "")
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 40),
  );

const url = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((v) => v || null)
  .refine((v) => !v || /^https?:\/\/\S+$/i.test(v), "Enter a full URL starting with https://");

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only")
    .max(80),
  category: z.enum(["websites", "web-applications", "e-commerce", "ai"]),
  subtitle: z.string().trim().max(160).default(""),
  is_concept: z.boolean(),
  short_description: z.string().trim().max(300).default(""),
  full_description: z.string().trim().max(5000).default(""),
  objective: z.string().trim().max(3000).default(""),
  challenge: z.string().trim().max(3000).default(""),
  solution: z.string().trim().max(3000).default(""),
  design_direction: z.string().trim().max(3000).default(""),
  key_features: lines,
  technologies: lines,
  cover_image: z.string().trim().max(1000).optional().transform((v) => v || null),
  accent_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Use a hex colour like #8B5CF6").default("#8B5CF6"),
  live_url: url,
  featured: z.boolean(),
  published: z.boolean(),
  display_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const galleryItemSchema = z.object({
  image_url: z.string().trim().min(1).max(1000),
  alt_text: z.string().trim().max(200).default(""),
});

export const founderSchema = z.object({
  full_name: z.string().trim().min(1, "Name is required").max(120),
  designation: z.string().trim().max(120).default(""),
  biography: z.string().trim().max(4000).default(""),
  profile_image: z.string().trim().max(1000).optional().transform((v) => v || null),
  skills: lines,
  responsibilities: lines,
  display_order: z.coerce.number().int().min(0).max(99).default(0),
  instagram: url,
  linkedin: url,
  github: url,
  x: url,
  website: url,
});

export const noteSchema = z.object({ note: z.string().trim().min(1, "Write a note first").max(4000) });

export const statusSchema = z.enum(["new", "contacted", "discussion", "proposal_sent", "in_progress", "completed", "archived"]);
