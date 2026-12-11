-- ============================================================
-- VÉLORA — seed content (safe to re-run: upserts by slug/key)
-- Demo projects are clearly marked as concept work (is_concept = true).
-- ============================================================

-- ---------------------------------------------------------------- services
insert into public.services (slug, title, short_description, description, features, benefits, deliverables, technologies, icon, display_order)
values
('website-design-development', 'Website Design & Development',
 'Distinctive, fast websites that make the right first impression and turn visitors into conversations.',
 'We design and build websites from a blank page — no recycled templates. Every layout, interaction and line of copy is shaped around your audience and what you want them to do next. The result is a site that looks like you, loads quickly, and is easy for your team to keep up to date.',
 array['Business websites','Personal portfolios','Agency websites','Landing pages','Responsive design','SEO-friendly structure'],
 array['A custom visual identity on the web instead of a template look','Clear page structure that guides visitors to contact you','Fast loading on mobile networks','Search-engine-friendly foundations from day one'],
 array['Sitemap and content structure','Custom visual design for key pages','Responsive development for desktop, tablet and mobile','Basic on-page SEO setup','Launch support and handover walkthrough'],
 array['Next.js','React','TypeScript','Tailwind CSS','Motion'],
 'globe', 1),
('full-stack-development', 'Full-Stack Web Applications',
 'Custom web applications with real logins, databases and dashboards — built to fit how your business actually works.',
 'When an off-the-shelf tool does not fit, we build one that does. From booking systems to internal dashboards, we handle the interface, the server logic and the database, with security and maintainability built in from the start.',
 array['Custom web applications','Authentication systems','Admin dashboards','Database integration','API development','User management'],
 array['Software shaped around your workflow, not the other way round','Secure access control for your team and users','One codebase for frontend and backend','Room to grow as your needs change'],
 array['Technical plan and data model','Working application with authentication','Admin dashboard for managing data','Deployment to production hosting','Documentation for future development'],
 array['Next.js','TypeScript','Node.js','PostgreSQL','Supabase'],
 'layers', 2),
('e-commerce-development', 'E-Commerce Experiences',
 'Online stores that feel considered — clear product pages, smooth carts and checkouts people trust.',
 'We build e-commerce experiences that put your products first. Thoughtful browsing, filtering and product pages make buying easy, while a simple admin lets you manage products and orders without calling a developer.',
 array['Product catalogs','Shopping cart','Product filtering','Checkout integration','Order management','Admin product management'],
 array['A store that reflects the quality of your products','Fewer steps between browsing and buying','Mobile-first shopping experience','Tools to manage products and orders yourself'],
 array['Store structure and product page design','Catalog, cart and checkout flow','Payment provider integration','Order and product management dashboard','Launch checklist and training'],
 array['Next.js','React','Stripe / Razorpay','PostgreSQL','Tailwind CSS'],
 'shopping-bag', 3),
('ai-powered-solutions', 'AI-Powered Digital Solutions',
 'Practical AI features — assistants, smart search and automation — integrated where they genuinely help.',
 'AI is useful when it solves a real problem. We help you find those places — answering customer questions, searching your content, or automating repetitive work — and build them into your website or application responsibly.',
 array['AI chat interfaces','Intelligent search','AI-assisted workflows','Business automation','AI-integrated web applications'],
 array['Faster answers for your customers','Less time spent on repetitive tasks','Search that understands what people mean','AI features designed with clear limits and human oversight'],
 array['Use-case discovery and scoping','Prototype of the AI feature','Integration into your site or app','Guardrails, logging and usage limits','Handover with running-cost guidance'],
 array['Next.js','AI SDKs','Vector search','PostgreSQL','Serverless functions'],
 'sparkles', 4)
on conflict (slug) do update set
  title = excluded.title, short_description = excluded.short_description, description = excluded.description,
  features = excluded.features, benefits = excluded.benefits, deliverables = excluded.deliverables,
  technologies = excluded.technologies, icon = excluded.icon, display_order = excluded.display_order;

-- ---------------------------------------------------------------- projects (concepts)
insert into public.projects (title, slug, category, subtitle, is_concept, short_description, full_description, objective, challenge, solution, design_direction, key_features, technologies, cover_image, accent_color, featured, published, display_order)
values
('AURORA', 'aurora', 'websites', 'Premium Creative Agency Website', true,
 'An editorial, motion-led website concept for an independent creative agency.',
 'AURORA is a self-initiated concept exploring how a small creative agency could present its work with the confidence of a much larger studio. The site leans on large serif typography, generous space and soft gradient light to let the work breathe.',
 'Design a portfolio-first agency website that feels premium and personal, and makes it effortless for a prospective client to get in touch.',
 'Agency websites often bury their best work behind long introductions, or rely on so much animation that the content gets lost. The concept needed to feel expressive without getting in the way.',
 'We structured the site around the work itself: a short statement, then straight into selected projects. Motion is reserved for moments that add meaning — revealing a project, or guiding the eye to the next step.',
 'Editorial serif headlines paired with a clean sans-serif, deep near-black backgrounds and diffused lilac light. Thin rules and numbered sections give the layout a printed, magazine-like rhythm.',
 array['Editorial project index with numbered entries','Scroll-triggered image reveals','Case study template with full-bleed galleries','Studio and journal pages','Simple enquiry flow on every page'],
 array['Next.js','TypeScript','Tailwind CSS','Motion'],
 '/images/projects/aurora/cover.webp', '#E9A8FF', true, true, 1),
('NEXORA', 'nexora', 'web-applications', 'Modern SaaS Dashboard', true,
 'A concept analytics dashboard that turns dense business data into calm, readable insight.',
 'NEXORA is a concept SaaS dashboard for growing businesses that want a clear view of revenue, customers and channels without wading through spreadsheets. It explores how much clarity careful hierarchy can bring to a data-heavy interface.',
 'Create a dashboard where the most important numbers are understandable within seconds, on both desktop and mobile.',
 'Dashboards tend to show everything at once. With many metrics competing for attention, users struggle to find what changed and why it matters.',
 'We grouped information by the question it answers, led with four key metrics, and kept charts restrained — one accent colour for the primary series, a dashed line for comparison. Tables and filters sit one step below.',
 'A cool, low-contrast dark interface with periwinkle and violet accents. Rounded panels with hairline borders, tabular figures and quiet status chips keep the focus on the data.',
 array['KPI overview with period comparison','Interactive revenue chart','Channel breakdown','Customer table with status','Responsive mobile layouts','Role-based access concept'],
 array['Next.js','TypeScript','PostgreSQL','Supabase','Charting'],
 '/images/projects/nexora/cover.webp', '#7C9CFF', true, true, 2),
('LUMEN', 'lumen', 'e-commerce', 'E-Commerce Experience', true,
 'A warm, product-first online store concept for a contemporary lighting brand.',
 'LUMEN is a concept e-commerce experience for a design-led lighting brand. It explores how an online store can feel as considered as the products it sells — calm browsing, honest product pages, and a checkout that stays out of the way.',
 'Design a store that makes each product feel special while keeping browsing, filtering and checkout fast and familiar.',
 'Lighting is hard to sell online: shoppers want to understand the size, finish and the quality of light before they buy. Product pages needed to answer those questions without clutter.',
 'Large product imagery with warm glows suggests the light each piece gives off. Finish options, key details and delivery information sit right beside the add-to-cart button, and the cart summarises everything in one view.',
 'Warm near-black backgrounds, soft amber light and a geometric sans-serif. Product cards use quiet borders and generous padding so every lamp gets its own space.',
 array['Category filtering','Product detail pages with finish selection','Persistent cart','Streamlined checkout flow','Admin product management concept'],
 array['Next.js','React','Tailwind CSS','Payments integration','PostgreSQL'],
 '/images/projects/lumen/cover.webp', '#F2C14E', true, true, 3)
on conflict (slug) do update set
  title = excluded.title, category = excluded.category, subtitle = excluded.subtitle, is_concept = excluded.is_concept,
  short_description = excluded.short_description, full_description = excluded.full_description,
  objective = excluded.objective, challenge = excluded.challenge, solution = excluded.solution,
  design_direction = excluded.design_direction, key_features = excluded.key_features,
  technologies = excluded.technologies, cover_image = excluded.cover_image, accent_color = excluded.accent_color,
  featured = excluded.featured, published = excluded.published, display_order = excluded.display_order;

-- gallery images (replace for the three concept projects)
delete from public.project_images where project_id in (select id from public.projects where slug in ('aurora','nexora','lumen'));
insert into public.project_images (project_id, image_url, alt_text, display_order)
select p.id, g.url, g.alt, g.ord
from public.projects p
join (values
  ('aurora', '/images/projects/aurora/gallery-1.webp', 'AURORA concept — selected work section with large serif headline', 1),
  ('aurora', '/images/projects/aurora/gallery-2.webp', 'AURORA concept — three mobile screens', 2),
  ('nexora', '/images/projects/nexora/gallery-1.webp', 'NEXORA concept — revenue analytics chart', 1),
  ('nexora', '/images/projects/nexora/gallery-2.webp', 'NEXORA concept — three mobile dashboard screens', 2),
  ('lumen',  '/images/projects/lumen/gallery-1.webp',  'LUMEN concept — product detail page for a pendant lamp', 1),
  ('lumen',  '/images/projects/lumen/gallery-2.webp',  'LUMEN concept — mobile product and cart screens', 2)
) as g(slug, url, alt, ord) on g.slug = p.slug;

-- ---------------------------------------------------------------- founders (editable placeholders)
insert into public.profiles (full_name, designation, biography, skills, responsibilities, social_links, display_order)
select * from (values
  ('Hari V P', 'Co-Founder', 'Hari is a co-founder of VÉLORA. A full introduction will be added here soon.',
   array[]::text[], array[]::text[], '{}'::jsonb, 1),
  ('Kaviya R', 'Co-Founder', 'Kaviya is a co-founder of VÉLORA. A full introduction will be added here soon.',
   array[]::text[], array[]::text[], '{}'::jsonb, 2)
) v(full_name, designation, biography, skills, responsibilities, social_links, display_order)
where not exists (select 1 from public.profiles);

-- ---------------------------------------------------------------- site settings
insert into public.site_settings (setting_key, setting_value) values
('general', jsonb_build_object(
  'agency_name', 'VÉLORA Digital Studio',
  'short_name', 'VÉLORA',
  'tagline', 'We turn ambitious ideas into extraordinary digital experiences.',
  'logo_url', '')),
('availability', jsonb_build_object('enabled', true, 'label', 'Available for select projects')),
('contact', jsonb_build_object('email', '', 'whatsapp', '', 'location', 'India · Working worldwide')),
('social', jsonb_build_object('instagram', '', 'linkedin', '', 'github', '', 'x', '')),
('seo', jsonb_build_object(
  'title', 'VÉLORA Digital Studio — Websites, Web Apps & AI Experiences',
  'description', 'VÉLORA is an independent creative digital studio designing and building premium websites, full-stack web applications, e-commerce experiences and AI-powered solutions.')),
('footer', jsonb_build_object('description', 'An independent creative digital studio crafting websites, web applications and AI-powered experiences for ambitious businesses.')),
('inquiry', jsonb_build_object(
  'budget_options', jsonb_build_array('₹2,000 – ₹5,000', '₹5,000 – ₹10,000', '₹10,000 – ₹20,000', '₹20,000 – ₹35,000', '₹35,000 – ₹50,000', '₹50,000+', 'Not sure yet'),
  'timeline_options', jsonb_build_array('As soon as possible', 'Within 1 month', '1 – 3 months', '3+ months', 'Flexible')))
on conflict (setting_key) do nothing;
