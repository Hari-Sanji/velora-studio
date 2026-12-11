export type ProjectCategory = "websites" | "web-applications" | "e-commerce" | "ai";

export type InquiryStatus =
  | "new"
  | "contacted"
  | "discussion"
  | "proposal_sent"
  | "in_progress"
  | "completed"
  | "archived";

export type ProjectType =
  | "business-website"
  | "portfolio-website"
  | "e-commerce-website"
  | "full-stack-application"
  | "ai-powered-application"
  | "website-redesign"
  | "other";

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  alt_text: string;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  subtitle: string;
  is_concept: boolean;
  short_description: string;
  full_description: string;
  objective: string;
  challenge: string;
  solution: string;
  design_direction: string;
  key_features: string[];
  technologies: string[];
  cover_image: string | null;
  accent_color: string;
  live_url: string | null;
  featured: boolean;
  published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  project_images?: ProjectImage[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  features: string[];
  benefits: string[];
  deliverables: string[];
  technologies: string[];
  icon: string;
  display_order: number;
  active: boolean;
}

export interface SocialLinks {
  instagram?: string;
  linkedin?: string;
  github?: string;
  x?: string;
  website?: string;
  email?: string;
}

export interface Founder {
  id: string;
  full_name: string;
  designation: string;
  biography: string;
  profile_image: string | null;
  skills: string[];
  responsibilities: string[];
  social_links: SocialLinks;
  display_order: number;
}

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  project_type: ProjectType;
  description: string;
  estimated_budget: string | null;
  preferred_timeline: string | null;
  reference_url: string | null;
  additional_information: string | null;
  status: InquiryStatus;
  email_status: "pending" | "sent" | "failed" | "skipped";
  created_at: string;
  updated_at: string;
}

export interface InquiryNote {
  id: string;
  inquiry_id: string;
  author_id: string | null;
  note: string;
  created_at: string;
}

export interface SiteSettings {
  general: { agency_name: string; short_name: string; tagline: string; logo_url: string };
  availability: { enabled: boolean; label: string };
  contact: { email: string; whatsapp: string; location: string };
  social: { instagram: string; linkedin: string; github: string; x: string };
  seo: { title: string; description: string };
  footer: { description: string };
  inquiry: { budget_options: string[]; timeline_options: string[] };
}
