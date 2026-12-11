/**
 * Built-in content used when the database is unreachable (for example while a
 * free Supabase project is paused). It mirrors supabase/seed.sql so the public
 * site never renders empty. Real content always comes from the database first.
 */
import type { Founder, Project, Service, SiteSettings } from "@/types";

const ts = "2026-12-11T00:00:00.000Z";

export const FALLBACK_SETTINGS: SiteSettings = {
  general: {
    agency_name: "VÉLORA Digital Studio",
    short_name: "VÉLORA",
    tagline: "We turn ambitious ideas into extraordinary digital experiences.",
    logo_url: "",
  },
  availability: { enabled: true, label: "Available for select projects" },
  contact: { email: "", whatsapp: "", location: "India · Working worldwide" },
  social: { instagram: "", linkedin: "", github: "", x: "" },
  seo: {
    title: "VÉLORA Digital Studio — Websites, Web Apps & AI Experiences",
    description:
      "VÉLORA is an independent creative digital studio designing and building premium websites, full-stack web applications, e-commerce experiences and AI-powered solutions.",
  },
  footer: {
    description:
      "An independent creative digital studio crafting websites, web applications and AI-powered experiences for ambitious businesses.",
  },
  inquiry: {
    budget_options: ["₹2,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹20,000", "₹20,000 – ₹35,000", "₹35,000 – ₹50,000", "₹50,000+", "Not sure yet"],
    timeline_options: ["As soon as possible", "Within 1 month", "1 – 3 months", "3+ months", "Flexible"],
  },
};

const svc = (s: Omit<Service, "id" | "active">): Service => ({ ...s, id: `fallback-${s.slug}`, active: true });

export const FALLBACK_SERVICES: Service[] = [
  svc({
    slug: "website-design-development",
    title: "Website Design & Development",
    short_description: "Distinctive, fast websites that make the right first impression and turn visitors into conversations.",
    description:
      "We design and build websites from a blank page — no recycled templates. Every layout, interaction and line of copy is shaped around your audience and what you want them to do next. The result is a site that looks like you, loads quickly, and is easy for your team to keep up to date.",
    features: ["Business websites", "Personal portfolios", "Agency websites", "Landing pages", "Responsive design", "SEO-friendly structure"],
    benefits: ["A custom visual identity on the web instead of a template look", "Clear page structure that guides visitors to contact you", "Fast loading on mobile networks", "Search-engine-friendly foundations from day one"],
    deliverables: ["Sitemap and content structure", "Custom visual design for key pages", "Responsive development for desktop, tablet and mobile", "Basic on-page SEO setup", "Launch support and handover walkthrough"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    icon: "globe",
    display_order: 1,
  }),
  svc({
    slug: "full-stack-development",
    title: "Full-Stack Web Applications",
    short_description: "Custom web applications with real logins, databases and dashboards — built to fit how your business actually works.",
    description:
      "When an off-the-shelf tool does not fit, we build one that does. From booking systems to internal dashboards, we handle the interface, the server logic and the database, with security and maintainability built in from the start.",
    features: ["Custom web applications", "Authentication systems", "Admin dashboards", "Database integration", "API development", "User management"],
    benefits: ["Software shaped around your workflow, not the other way round", "Secure access control for your team and users", "One codebase for frontend and backend", "Room to grow as your needs change"],
    deliverables: ["Technical plan and data model", "Working application with authentication", "Admin dashboard for managing data", "Deployment to production hosting", "Documentation for future development"],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase"],
    icon: "layers",
    display_order: 2,
  }),
  svc({
    slug: "e-commerce-development",
    title: "E-Commerce Experiences",
    short_description: "Online stores that feel considered — clear product pages, smooth carts and checkouts people trust.",
    description:
      "We build e-commerce experiences that put your products first. Thoughtful browsing, filtering and product pages make buying easy, while a simple admin lets you manage products and orders without calling a developer.",
    features: ["Product catalogs", "Shopping cart", "Product filtering", "Checkout integration", "Order management", "Admin product management"],
    benefits: ["A store that reflects the quality of your products", "Fewer steps between browsing and buying", "Mobile-first shopping experience", "Tools to manage products and orders yourself"],
    deliverables: ["Store structure and product page design", "Catalog, cart and checkout flow", "Payment provider integration", "Order and product management dashboard", "Launch checklist and training"],
    technologies: ["Next.js", "React", "Stripe / Razorpay", "PostgreSQL", "Tailwind CSS"],
    icon: "shopping-bag",
    display_order: 3,
  }),
  svc({
    slug: "ai-powered-solutions",
    title: "AI-Powered Digital Solutions",
    short_description: "Practical AI features — assistants, smart search and automation — integrated where they genuinely help.",
    description:
      "AI is useful when it solves a real problem. We help you find those places — answering customer questions, searching your content, or automating repetitive work — and build them into your website or application responsibly.",
    features: ["AI chat interfaces", "Intelligent search", "AI-assisted workflows", "Business automation", "AI-integrated web applications"],
    benefits: ["Faster answers for your customers", "Less time spent on repetitive tasks", "Search that understands what people mean", "AI features designed with clear limits and human oversight"],
    deliverables: ["Use-case discovery and scoping", "Prototype of the AI feature", "Integration into your site or app", "Guardrails, logging and usage limits", "Handover with running-cost guidance"],
    technologies: ["Next.js", "AI SDKs", "Vector search", "PostgreSQL", "Serverless functions"],
    icon: "sparkles",
    display_order: 4,
  }),
];

const proj = (p: Omit<Project, "id" | "created_at" | "updated_at" | "live_url" | "published" | "featured" | "is_concept">): Project => ({
  ...p,
  id: `fallback-${p.slug}`,
  is_concept: true,
  live_url: null,
  featured: true,
  published: true,
  created_at: ts,
  updated_at: ts,
});

const gallery = (slug: string, alts: [string, string]) =>
  alts.map((alt, i) => ({
    id: `fallback-${slug}-${i + 1}`,
    project_id: `fallback-${slug}`,
    image_url: `/images/projects/${slug}/gallery-${i + 1}.webp`,
    alt_text: alt,
    display_order: i + 1,
  }));

export const FALLBACK_PROJECTS: Project[] = [
  proj({
    title: "AURORA",
    slug: "aurora",
    category: "websites",
    subtitle: "Premium Creative Agency Website",
    short_description: "An editorial, motion-led website concept for an independent creative agency.",
    full_description:
      "AURORA is a self-initiated concept exploring how a small creative agency could present its work with the confidence of a much larger studio. The site leans on large serif typography, generous space and soft gradient light to let the work breathe.",
    objective: "Design a portfolio-first agency website that feels premium and personal, and makes it effortless for a prospective client to get in touch.",
    challenge:
      "Agency websites often bury their best work behind long introductions, or rely on so much animation that the content gets lost. The concept needed to feel expressive without getting in the way.",
    solution:
      "We structured the site around the work itself: a short statement, then straight into selected projects. Motion is reserved for moments that add meaning — revealing a project, or guiding the eye to the next step.",
    design_direction:
      "Editorial serif headlines paired with a clean sans-serif, deep near-black backgrounds and diffused lilac light. Thin rules and numbered sections give the layout a printed, magazine-like rhythm.",
    key_features: ["Editorial project index with numbered entries", "Scroll-triggered image reveals", "Case study template with full-bleed galleries", "Studio and journal pages", "Simple enquiry flow on every page"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    cover_image: "/images/projects/aurora/cover.webp",
    accent_color: "#E9A8FF",
    display_order: 1,
    project_images: gallery("aurora", ["AURORA concept — selected work section with large serif headline", "AURORA concept — three mobile screens"]),
  }),
  proj({
    title: "NEXORA",
    slug: "nexora",
    category: "web-applications",
    subtitle: "Modern SaaS Dashboard",
    short_description: "A concept analytics dashboard that turns dense business data into calm, readable insight.",
    full_description:
      "NEXORA is a concept SaaS dashboard for growing businesses that want a clear view of revenue, customers and channels without wading through spreadsheets. It explores how much clarity careful hierarchy can bring to a data-heavy interface.",
    objective: "Create a dashboard where the most important numbers are understandable within seconds, on both desktop and mobile.",
    challenge: "Dashboards tend to show everything at once. With many metrics competing for attention, users struggle to find what changed and why it matters.",
    solution:
      "We grouped information by the question it answers, led with four key metrics, and kept charts restrained — one accent colour for the primary series, a dashed line for comparison. Tables and filters sit one step below.",
    design_direction:
      "A cool, low-contrast dark interface with periwinkle and violet accents. Rounded panels with hairline borders, tabular figures and quiet status chips keep the focus on the data.",
    key_features: ["KPI overview with period comparison", "Interactive revenue chart", "Channel breakdown", "Customer table with status", "Responsive mobile layouts", "Role-based access concept"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Charting"],
    cover_image: "/images/projects/nexora/cover.webp",
    accent_color: "#7C9CFF",
    display_order: 2,
    project_images: gallery("nexora", ["NEXORA concept — revenue analytics chart", "NEXORA concept — three mobile dashboard screens"]),
  }),
  proj({
    title: "LUMEN",
    slug: "lumen",
    category: "e-commerce",
    subtitle: "E-Commerce Experience",
    short_description: "A warm, product-first online store concept for a contemporary lighting brand.",
    full_description:
      "LUMEN is a concept e-commerce experience for a design-led lighting brand. It explores how an online store can feel as considered as the products it sells — calm browsing, honest product pages, and a checkout that stays out of the way.",
    objective: "Design a store that makes each product feel special while keeping browsing, filtering and checkout fast and familiar.",
    challenge:
      "Lighting is hard to sell online: shoppers want to understand the size, finish and the quality of light before they buy. Product pages needed to answer those questions without clutter.",
    solution:
      "Large product imagery with warm glows suggests the light each piece gives off. Finish options, key details and delivery information sit right beside the add-to-cart button, and the cart summarises everything in one view.",
    design_direction:
      "Warm near-black backgrounds, soft amber light and a geometric sans-serif. Product cards use quiet borders and generous padding so every lamp gets its own space.",
    key_features: ["Category filtering", "Product detail pages with finish selection", "Persistent cart", "Streamlined checkout flow", "Admin product management concept"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Payments integration", "PostgreSQL"],
    cover_image: "/images/projects/lumen/cover.webp",
    accent_color: "#F2C14E",
    display_order: 3,
    project_images: gallery("lumen", ["LUMEN concept — product detail page for a pendant lamp", "LUMEN concept — mobile product and cart screens"]),
  }),
];

export const FALLBACK_FOUNDERS: Founder[] = [
  {
    id: "fallback-hari",
    full_name: "Hari V P",
    designation: "Co-Founder",
    biography: "Hari is a co-founder of VÉLORA. A full introduction will be added here soon.",
    profile_image: null,
    skills: [],
    responsibilities: [],
    social_links: {},
    display_order: 1,
  },
  {
    id: "fallback-kaviya",
    full_name: "Kaviya R",
    designation: "Co-Founder",
    biography: "Kaviya is a co-founder of VÉLORA. A full introduction will be added here soon.",
    profile_image: null,
    skills: [],
    responsibilities: [],
    social_links: {},
    display_order: 2,
  },
];
