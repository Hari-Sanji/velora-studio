import type { InquiryStatus, ProjectCategory, ProjectType } from "@/types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/process", label: "Our Process" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

export const PROJECT_CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: "websites", label: "Websites" },
  { value: "web-applications", label: "Web Applications" },
  { value: "e-commerce", label: "E-Commerce" },
  { value: "ai", label: "AI Projects" },
];

export const categoryLabel = (c: ProjectCategory) =>
  PROJECT_CATEGORIES.find((x) => x.value === c)?.label ?? c;

export const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: "business-website", label: "Business Website" },
  { value: "portfolio-website", label: "Portfolio Website" },
  { value: "e-commerce-website", label: "E-Commerce Website" },
  { value: "full-stack-application", label: "Full-Stack Application" },
  { value: "ai-powered-application", label: "AI-Powered Application" },
  { value: "website-redesign", label: "Website Redesign" },
  { value: "other", label: "Other" },
];

export const projectTypeLabel = (t: string) => PROJECT_TYPES.find((x) => x.value === t)?.label ?? t;

export const INQUIRY_STATUSES: { value: InquiryStatus; label: string; tone: string }[] = [
  { value: "new", label: "New", tone: "bg-accent/15 text-accent-3 ring-accent/30" },
  { value: "contacted", label: "Contacted", tone: "bg-sky-400/10 text-sky-300 ring-sky-400/25" },
  { value: "discussion", label: "Discussion", tone: "bg-indigo-400/10 text-indigo-300 ring-indigo-400/25" },
  { value: "proposal_sent", label: "Proposal Sent", tone: "bg-amber-400/10 text-amber-300 ring-amber-400/25" },
  { value: "in_progress", label: "In Progress", tone: "bg-orange-400/10 text-orange-300 ring-orange-400/25" },
  { value: "completed", label: "Completed", tone: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/25" },
  { value: "archived", label: "Archived", tone: "bg-white/5 text-muted ring-white/10" },
];

export const PROCESS_STEPS = [
  { no: "01", title: "Discover", text: "Understand your business, your audience and what the project needs to achieve." },
  { no: "02", title: "Strategize", text: "Define the scope, page structure and technical direction before anything is designed." },
  { no: "03", title: "Design", text: "Create visual concepts and the user experience, refined together with you." },
  { no: "04", title: "Develop", text: "Build a responsive frontend and the backend functionality it needs." },
  { no: "05", title: "Launch", text: "Test, optimise and deploy the finished website to production." },
  { no: "06", title: "Support", text: "Offer maintenance and improvements based on the support we agree." },
] as const;

export const WHY_US = [
  { title: "Direct communication", text: "You talk to the people designing and building your project — no account managers in between." },
  { title: "Thoughtful design", text: "Every layout decision has a reason: clarity first, personality second, decoration last." },
  { title: "Modern technologies", text: "We build with current, well-supported tools so your site stays fast and maintainable." },
  { title: "Custom-built solutions", text: "No recycled templates. What we make is shaped around your brand and your goals." },
  { title: "Responsive experiences", text: "Designed for phones, tablets and large screens individually — not just shrunk to fit." },
  { title: "Focus on business goals", text: "Beautiful is the baseline. We design for enquiries, sales and the results you care about." },
] as const;
