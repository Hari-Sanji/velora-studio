# VÉLORA Digital Studio

Premium agency website for **VÉLORA Digital Studio** (Hari V P & Kaviya R), with a project-inquiry system, a protected admin dashboard and a Supabase backend.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis · Three.js / React Three Fiber / Drei · Supabase (Postgres, Auth, Storage, RLS) · Resend · Zod · React Hook Form · Lucide.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** (`node -v`).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The admin dashboard is at <http://localhost:3000/admin>.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only |

---

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill it in (your `.env.local` is already set up). **Never commit `.env.local`** — `.gitignore` excludes it.

| Variable | Where it comes from | Secret? |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your site URL, e.g. `https://velora.studio` | No |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → API Keys → **publishable** key | No (browser-safe, protected by RLS) |
| `INQUIRY_SERVER_SECRET` | A long random string you generate (see §3.3) | **Yes** |
| `RESEND_API_KEY` | Resend → API Keys (**sending access**) | **Yes** |
| `RESEND_FROM_EMAIL` | Sender on a verified Resend domain | No |
| `CONTACT_TO_EMAIL` | Inbox that receives new inquiries | No |
| `RESEND_TEMPLATE_NEW_INQUIRY` / `RESEND_TEMPLATE_INQUIRY_RECEIVED` | Resend template aliases (already published) | No |
| `SEND_CLIENT_ACKNOWLEDGEMENT` | `true` once your domain is verified in Resend | No |

The Supabase **service-role key is not used anywhere** — public inquiries go through a locked-down database function instead, so there's no all-powerful key to leak.

---

## 3. Supabase (database, auth, storage)

The `velora-studio` project is already created and migrated. To recreate it elsewhere:

1. **Run the migrations** in order (SQL Editor, or `supabase db push` with the CLI):
   - `supabase/migrations/20261211000001_initial_schema.sql` — tables, indexes, constraints, Row Level Security, `media` storage bucket
   - `supabase/migrations/20261211000002_inquiry_submission_rpc.sql` — rate-limited `submit_inquiry()` function and dashboard counts
2. **Seed content:** run `supabase/seed.sql` (services, the three concept projects, founder placeholders, settings). Safe to re-run.
3. **Inquiry server secret:** generate one with
   `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`,
   put it in `INQUIRY_SERVER_SECRET`, and register it with `supabase/inquiry-secret.sql`.

### Create your admin login

1. Supabase → **Authentication → Users → Add user → Create new user** (email + strong password, tick *Auto Confirm User*).
2. Supabase → **SQL Editor** → open `supabase/admin-setup.sql`, change the email, **Run**.
3. Sign in at `/admin/login`.
4. Recommended: Authentication → Sign In / Providers → turn **off** "Allow new users to sign up". (Even if someone signs up, they get no access unless they're in `admin_users`.)

### Security model

- **RLS on every table.** Visitors can read only published projects, active services, founder profiles and site settings. Inquiries and notes are readable only by admins.
- Admin writes are checked three times: the proxy redirects signed-out users, every page/Server Action calls `requireAdmin()` (verified with Supabase Auth on the server), and the database enforces `is_admin()` policies.
- Image uploads go to the `media` bucket: admins only, images only, 5 MB max (enforced by the bucket and validated in the app).
- The contact form has server-side Zod validation, a honeypot field, a minimum fill time, link limits, a 32 KB body limit, same-origin checks, per-IP (hashed, never stored raw) and per-email rate limits, and duplicate protection.
- All user text is HTML-escaped before being put into emails. Security headers are set in `next.config.ts`.

> **Free plan note:** Supabase pauses free projects after a week without activity. If that happens, the public site keeps working with its built-in content (`src/content/fallback.ts`); restore the project from the Supabase dashboard to bring back live data and the contact form.

---

## 4. Email (Resend)

Already set up: two published templates (`velora-new-inquiry`, `velora-inquiry-received`) and a sending-only API key in `.env.local`.

- Until you verify a domain, Resend's test sender (`onboarding@resend.dev`) only delivers to the email address you signed up to Resend with, so `CONTACT_TO_EMAIL` must be that address.
- **To email clients:** buy a domain → Resend → Domains → add e.g. `mail.yourdomain.com` → add the DNS records → once verified set `RESEND_FROM_EMAIL="VÉLORA <hello@mail.yourdomain.com>"` and `SEND_CLIENT_ACKNOWLEDGEMENT=true`.
- Each inquiry's email outcome is recorded (`email_status`) and shown in the admin inquiry view.

---

## 5. Deploy to Vercel

1. Create a GitHub repository and push this folder:
   ```bash
   git init && git add . && git commit -m "VÉLORA website"
   git branch -M main
   git remote add origin https://github.com/<you>/velora-studio.git
   git push -u origin main
   ```
2. Vercel → **Add New → Project** → import the repository (framework: Next.js, defaults are fine).
3. Add **every variable from `.env.local`** under Settings → Environment Variables, with `NEXT_PUBLIC_SITE_URL` set to your real domain.
4. Deploy. Then Settings → Domains → add your custom domain.
5. Test: submit the contact form on the live site, confirm the inquiry appears in `/admin` and the email arrives.

> Vercel's free Hobby plan is for personal, non-commercial use. Once VÉLORA is taking paying clients, use Vercel Pro (or another host that runs Next.js).

---

## 6. Editing content

Everything visitors see can be changed from **/admin** without touching code:

- **Inquiries** — search, filter by type/status, sort, update status, internal notes, delete.
- **Projects** — create/edit/delete, cover + gallery uploads, technology tags, live link, featured, draft/publish, *Concept project* label.
- **Founders** — photo, name, designation, introduction, skills, responsibilities, social links.
- **Site settings** — agency name, tagline, logo, contact email, WhatsApp, socials, availability badge, SEO defaults, footer text, budget and timeline options for the form.

Changes appear on the public site immediately (cache tags are refreshed on save).

**Honesty rules built in:** concept projects are always labelled; there are no fake testimonials, client logos or statistics; empty contact/social fields are simply hidden.

---

## 7. Project structure

```
src/
  app/
    (site)/            public pages: home, services, work, about, process, contact, faq, privacy, terms
    admin/             login + protected dashboard ((dashboard)/…) and Server Actions (actions.ts)
    api/inquiries/     contact-form endpoint
    sitemap.ts robots.ts not-found.tsx icon.svg layout.tsx globals.css
  components/          layout, navigation, hero, three (3D), sections, cards, forms, admin, ui, animations
  lib/                 supabase clients + auth, data (cached reads), validation (zod), email, security
  config/site.ts       navigation, categories, statuses, process steps
  content/             built-in fallback content, FAQ
  proxy.ts             session refresh + admin redirect (Next 16 "proxy", formerly middleware)
supabase/              migrations, seed.sql, admin-setup.sql, inquiry-secret.sql
public/images/         concept project covers & galleries, Open Graph image
```

---

## 8. Testing report (11 Dec 2026)

| Check | Result |
| --- | --- |
| `npm run build` (incl. TypeScript) | ✅ passes, 33 routes, no errors |
| `npm run lint` | ✅ clean |
| All public routes return 200; unknown routes show custom 404 (noindex) | ✅ |
| `/admin/*` redirects to `/admin/login` when signed out | ✅ |
| Security headers present | ✅ |
| Contact API: wrong content type, bad JSON, invalid fields, honeypot, too-fast submit, cross-origin, oversized body | ✅ all rejected correctly |
| Contact form client validation + error banner | ✅ (browser test) |
| No horizontal overflow at 360 / 768 / 1024 px on every public page | ✅ |
| 3D hero renders (WebGL) and falls back to a static orb on mobile / low-power / reduced-motion | ✅ |
| Database: migrations applied, RLS on every table | ✅ |
| Live inquiry → database → email, admin login and CRUD | ⏳ to verify on your machine (the build sandbox can't reach Supabase) |
