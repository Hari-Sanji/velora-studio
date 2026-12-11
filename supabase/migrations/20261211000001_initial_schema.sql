-- ============================================================
-- VÉLORA Digital Studio — initial schema
-- Tables, indexes, constraints, timestamps, Row Level Security and storage.
-- ============================================================

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Admin users (roles). Passwords live in Supabase Auth only — never in these tables.
create table public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  role       text not null default 'admin' check (role in ('owner', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users au where au.user_id = (select auth.uid()));
$$;

-- Founders / team profiles
create table public.profiles (
  id               uuid primary key default gen_random_uuid(),
  full_name        text not null check (char_length(full_name) between 1 and 120),
  designation      text not null default '' check (char_length(designation) <= 120),
  biography        text not null default '' check (char_length(biography) <= 4000),
  profile_image    text,
  skills           text[] not null default '{}',
  responsibilities text[] not null default '{}',
  social_links     jsonb not null default '{}'::jsonb,
  display_order    integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index profiles_display_order_idx on public.profiles (display_order);
create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();

-- Services
create table public.services (
  id                uuid primary key default gen_random_uuid(),
  slug              text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title             text not null,
  short_description text not null default '',
  description       text not null default '',
  features          text[] not null default '{}',
  benefits          text[] not null default '{}',
  deliverables      text[] not null default '{}',
  technologies      text[] not null default '{}',
  icon              text not null default 'globe',
  display_order     integer not null default 0,
  active            boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index services_active_order_idx on public.services (active, display_order);
create trigger services_updated_at before update on public.services for each row execute function public.set_updated_at();

-- Projects / case studies
create table public.projects (
  id                uuid primary key default gen_random_uuid(),
  title             text not null check (char_length(title) between 1 and 120),
  slug              text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category          text not null check (category in ('websites', 'web-applications', 'e-commerce', 'ai')),
  subtitle          text not null default '',
  is_concept        boolean not null default true,
  short_description text not null default '',
  full_description  text not null default '',
  objective         text not null default '',
  challenge         text not null default '',
  solution          text not null default '',
  design_direction  text not null default '',
  key_features      text[] not null default '{}',
  technologies      text[] not null default '{}',
  cover_image       text,
  accent_color      text not null default '#8B5CF6' check (accent_color ~ '^#[0-9A-Fa-f]{6}$'),
  live_url          text,
  featured          boolean not null default false,
  published         boolean not null default false,
  display_order     integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index projects_published_idx on public.projects (published, display_order);
create index projects_featured_idx  on public.projects (featured) where published;
create index projects_category_idx  on public.projects (category);
create trigger projects_updated_at before update on public.projects for each row execute function public.set_updated_at();

create table public.project_images (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  image_url     text not null,
  alt_text      text not null default '',
  display_order integer not null default 0,
  created_at    timestamptz not null default now()
);
create index project_images_project_idx on public.project_images (project_id, display_order);

-- Inquiries (private)
create table public.inquiries (
  id                     uuid primary key default gen_random_uuid(),
  full_name              text not null check (char_length(full_name) between 2 and 100),
  email                  text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company_name           text check (char_length(company_name) <= 120),
  project_type           text not null check (project_type in (
                           'business-website', 'portfolio-website', 'e-commerce-website',
                           'full-stack-application', 'ai-powered-application', 'website-redesign', 'other')),
  description            text not null check (char_length(description) between 20 and 5000),
  estimated_budget       text check (char_length(estimated_budget) <= 80),
  preferred_timeline     text check (char_length(preferred_timeline) <= 80),
  reference_url          text check (char_length(reference_url) <= 500),
  additional_information text check (char_length(additional_information) <= 3000),
  status                 text not null default 'new' check (status in (
                           'new', 'contacted', 'discussion', 'proposal_sent', 'in_progress', 'completed', 'archived')),
  ip_hash                text,
  email_status           text not null default 'pending' check (email_status in ('pending', 'sent', 'failed', 'skipped')),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);
create index inquiries_status_idx       on public.inquiries (status);
create index inquiries_created_at_idx   on public.inquiries (created_at desc);
create index inquiries_project_type_idx on public.inquiries (project_type);
create index inquiries_ip_hash_idx      on public.inquiries (ip_hash, created_at desc);
create index inquiries_email_idx        on public.inquiries (lower(email), created_at desc);
create trigger inquiries_updated_at before update on public.inquiries for each row execute function public.set_updated_at();

create table public.inquiry_notes (
  id         uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.inquiries (id) on delete cascade,
  author_id  uuid references auth.users (id) on delete set null,
  note       text not null check (char_length(note) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index inquiry_notes_inquiry_idx on public.inquiry_notes (inquiry_id, created_at desc);
create index inquiry_notes_author_idx  on public.inquiry_notes (author_id);

-- Site settings (key/value)
create table public.site_settings (
  id            uuid primary key default gen_random_uuid(),
  setting_key   text not null unique check (setting_key ~ '^[a-z_]+$'),
  setting_value jsonb not null default '{}'::jsonb,
  updated_at    timestamptz not null default now()
);
create trigger site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

-- ============================================================ RLS
alter table public.admin_users    enable row level security;
alter table public.profiles       enable row level security;
alter table public.services       enable row level security;
alter table public.projects       enable row level security;
alter table public.project_images enable row level security;
alter table public.inquiries      enable row level security;
alter table public.inquiry_notes  enable row level security;
alter table public.site_settings  enable row level security;

create policy "admin_users: read own" on public.admin_users for select to authenticated using (user_id = (select auth.uid()));

create policy "profiles: public read"  on public.profiles for select to anon, authenticated using (true);
create policy "profiles: admin insert" on public.profiles for insert to authenticated with check ((select public.is_admin()));
create policy "profiles: admin update" on public.profiles for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "profiles: admin delete" on public.profiles for delete to authenticated using ((select public.is_admin()));

create policy "services: read"         on public.services for select to anon, authenticated using (active or (select public.is_admin()));
create policy "services: admin insert" on public.services for insert to authenticated with check ((select public.is_admin()));
create policy "services: admin update" on public.services for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "services: admin delete" on public.services for delete to authenticated using ((select public.is_admin()));

create policy "projects: read"         on public.projects for select to anon, authenticated using (published or (select public.is_admin()));
create policy "projects: admin insert" on public.projects for insert to authenticated with check ((select public.is_admin()));
create policy "projects: admin update" on public.projects for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "projects: admin delete" on public.projects for delete to authenticated using ((select public.is_admin()));

create policy "project_images: read" on public.project_images for select to anon, authenticated using (
  exists (select 1 from public.projects p where p.id = project_id and (p.published or (select public.is_admin())))
);
create policy "project_images: admin insert" on public.project_images for insert to authenticated with check ((select public.is_admin()));
create policy "project_images: admin update" on public.project_images for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "project_images: admin delete" on public.project_images for delete to authenticated using ((select public.is_admin()));

-- Inquiries: admin only. Public submissions go through public.submit_inquiry() (next migration).
create policy "inquiries: admin read"   on public.inquiries for select to authenticated using ((select public.is_admin()));
create policy "inquiries: admin update" on public.inquiries for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "inquiries: admin delete" on public.inquiries for delete to authenticated using ((select public.is_admin()));

create policy "inquiry_notes: admin read"   on public.inquiry_notes for select to authenticated using ((select public.is_admin()));
create policy "inquiry_notes: admin insert" on public.inquiry_notes for insert to authenticated with check ((select public.is_admin()) and author_id = (select auth.uid()));
create policy "inquiry_notes: admin delete" on public.inquiry_notes for delete to authenticated using ((select public.is_admin()));

create policy "site_settings: public read"  on public.site_settings for select to anon, authenticated using (true);
create policy "site_settings: admin insert" on public.site_settings for insert to authenticated with check ((select public.is_admin()));
create policy "site_settings: admin update" on public.site_settings for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- ============================================================ Storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "media: admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (select public.is_admin()));
create policy "media: admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and (select public.is_admin()));
create policy "media: admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and (select public.is_admin()));
