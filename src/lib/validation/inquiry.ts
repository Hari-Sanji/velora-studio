import { z } from "zod";
import { PROJECT_TYPES } from "@/config/site";
import type { ProjectType } from "@/types";

const projectTypeValues = PROJECT_TYPES.map((t) => t.value) as [ProjectType, ...ProjectType[]];

const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters.`).optional().or(z.literal(""));

export const inquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(100, "That name is a little long."),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email("Please enter a valid email address.")),
  company_name: optionalText(120),
  project_type: z.enum(projectTypeValues, { error: "Please choose a project type." }),
  description: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters.")
    .max(5000, "Please keep the description under 5,000 characters."),
  estimated_budget: z.string().trim().min(1, "Please choose an estimated budget.").max(80),
  preferred_timeline: z.string().trim().min(1, "Please choose a preferred timeline.").max(80),
  reference_url: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v) || /^[^\s.]+\.[^\s]+$/i.test(v), {
      message: "Please enter a valid website address, e.g. example.com",
    }),
  additional_information: optionalText(3000),
  // anti-spam fields
  website: z.string().max(0).optional().or(z.literal("")), // honeypot — must stay empty
  started_at: z.number().int().positive(),
  submission_id: z.string().uuid(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** Client-side form schema: same rules, without the server-managed fields. */
export const inquiryFormSchema = inquirySchema.omit({ started_at: true, submission_id: true });
export type InquiryFormValues = z.infer<typeof inquiryFormSchema>;
