-- =============================================================================
-- Ibrahim Dawood Portfolio — Architectural Command Atelier (Admin CMS & Leads)
-- Migration: 001_admin_cms_schema.sql
-- Idempotent PostgreSQL + RLS + Storage setup for Supabase
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Single-Owner Allowlist & Security Helper
-- -----------------------------------------------------------------------------
create table if not exists public.admin_owners (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_owners enable row level security;

insert into public.admin_owners (email)
values ('12baraka34@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_portfolio_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    auth.role() = 'authenticated'
    and exists (
      select 1
      from public.admin_owners ao
      where lower(ao.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    ),
    false
  );
$$;

drop policy if exists "Owners can view allowlist" on public.admin_owners;
create policy "Owners can view allowlist"
  on public.admin_owners
  for select
  using (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 2. Updated-at Trigger Helper
-- -----------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 3. Profile Settings (Singleton row id = 1)
-- -----------------------------------------------------------------------------
create table if not exists public.profile_settings (
  id int primary key default 1 check (id = 1),
  personal_info jsonb not null default '{}'::jsonb,
  is_available boolean not null default true,
  availability_text_en text not null default 'Available for Select Venture & Tech Lead Roles',
  availability_text_ar text not null default 'متاح لمشاريع مختارة وقيادة تقنية',
  cv_url text not null default '/assets/cv/Ibrahim NasserCV (Flutter).pdf',
  updated_at timestamptz not null default now()
);

alter table public.profile_settings enable row level security;

drop trigger if exists trg_profile_settings_updated_at on public.profile_settings;
create trigger trg_profile_settings_updated_at
  before update on public.profile_settings
  for each row execute function public.touch_updated_at();

drop policy if exists "Public can read profile settings" on public.profile_settings;
create policy "Public can read profile settings"
  on public.profile_settings
  for select
  using (true);

drop policy if exists "Owner manages profile settings" on public.profile_settings;
create policy "Owner manages profile settings"
  on public.profile_settings
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 4. Projects & Deep-Dive Case Studies
-- -----------------------------------------------------------------------------
create table if not exists public.projects (
  id text primary key,
  sort_order int not null default 0,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  category text not null default 'Mobile',
  layout_weight text not null default 'card',
  platforms text[] not null default array['mobile']::text[],
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_published_sort
  on public.projects (is_published, sort_order asc);

alter table public.projects enable row level security;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.touch_updated_at();

drop policy if exists "Public reads published projects" on public.projects;
create policy "Public reads published projects"
  on public.projects
  for select
  using (is_published = true or public.is_portfolio_owner());

drop policy if exists "Owner manages projects" on public.projects;
create policy "Owner manages projects"
  on public.projects
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

create table if not exists public.project_case_studies (
  project_id text primary key references public.projects(id) on delete cascade,
  is_published boolean not null default true,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.project_case_studies enable row level security;

drop trigger if exists trg_case_studies_updated_at on public.project_case_studies;
create trigger trg_case_studies_updated_at
  before update on public.project_case_studies
  for each row execute function public.touch_updated_at();

drop policy if exists "Public reads published case studies" on public.project_case_studies;
create policy "Public reads published case studies"
  on public.project_case_studies
  for select
  using (is_published = true or public.is_portfolio_owner());

drop policy if exists "Owner manages case studies" on public.project_case_studies;
create policy "Owner manages case studies"
  on public.project_case_studies
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 5. Engineering Journal / Blog Articles
-- -----------------------------------------------------------------------------
create table if not exists public.articles (
  id text primary key,
  slug text unique not null,
  category text not null default 'Software Engineering',
  sort_order int not null default 0,
  is_published boolean not null default true,
  title_en text not null,
  title_ar text not null,
  excerpt_en text not null default '',
  excerpt_ar text not null default '',
  content_en text not null default '',
  content_ar text not null default '',
  code_snippet text not null default '',
  tags text[] not null default '{}'::text[],
  date_en text not null default '',
  date_ar text not null default '',
  read_time_en text not null default '5 min read',
  read_time_ar text not null default '5 دقائق للقراءة',
  published_at timestamptz default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_articles_published_sort
  on public.articles (is_published, sort_order asc);

alter table public.articles enable row level security;

drop trigger if exists trg_articles_updated_at on public.articles;
create trigger trg_articles_updated_at
  before update on public.articles
  for each row execute function public.touch_updated_at();

drop policy if exists "Public reads published articles" on public.articles;
create policy "Public reads published articles"
  on public.articles
  for select
  using (is_published = true or public.is_portfolio_owner());

drop policy if exists "Owner manages articles" on public.articles;
create policy "Owner manages articles"
  on public.articles
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 6. Career & Credibility Vault (Experiences, Skills, Certificates, Reviews)
-- -----------------------------------------------------------------------------
create table if not exists public.career_entries (
  id text primary key,
  kind text not null check (kind in ('experience', 'skill_category', 'certificate', 'recommendation')),
  sort_order int not null default 0,
  is_published boolean not null default true,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_career_entries_kind_sort
  on public.career_entries (kind, is_published, sort_order asc);

alter table public.career_entries enable row level security;

drop trigger if exists trg_career_entries_updated_at on public.career_entries;
create trigger trg_career_entries_updated_at
  before update on public.career_entries
  for each row execute function public.touch_updated_at();

drop policy if exists "Public reads published career entries" on public.career_entries;
create policy "Public reads published career entries"
  on public.career_entries
  for select
  using (is_published = true or public.is_portfolio_owner());

drop policy if exists "Owner manages career entries" on public.career_entries;
create policy "Owner manages career entries"
  on public.career_entries
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 7. Contact Leads Inbox
-- -----------------------------------------------------------------------------
create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 160),
  email text not null check (char_length(trim(email)) between 3 and 254),
  scope text not null default 'mobile' check (char_length(scope) <= 48),
  engagement text not null default 'fixed' check (char_length(engagement) <= 48),
  message text not null check (char_length(trim(message)) between 3 and 5000),
  locale text not null default 'en' check (locale in ('en', 'ar')),
  status text not null default 'new' check (status in ('new', 'reviewing', 'replied', 'won', 'archived')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  replied_at timestamptz
);

create index if not exists idx_contact_leads_status_created
  on public.contact_leads (status, created_at desc);

alter table public.contact_leads enable row level security;

drop policy if exists "Public can submit new contact leads" on public.contact_leads;
create policy "Public can submit new contact leads"
  on public.contact_leads
  for insert
  with check (
    status = 'new'
    and internal_notes = ''
    and replied_at is null
  );

drop policy if exists "Owner reads and manages contact leads" on public.contact_leads;
create policy "Owner reads and manages contact leads"
  on public.contact_leads
  for all
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

-- -----------------------------------------------------------------------------
-- 8. First-Party Cookieless Telemetry Rollups
-- -----------------------------------------------------------------------------
create table if not exists public.telemetry_rollups (
  day date not null default current_date,
  event_type text not null check (event_type in ('page_view', 'project_view', 'article_view', 'cv_download', 'lead_submit')),
  target_slug text not null default '/' check (char_length(target_slug) between 1 and 160),
  count int not null default 0 check (count >= 0),
  primary key (day, event_type, target_slug)
);

create index if not exists idx_telemetry_rollups_day
  on public.telemetry_rollups (day desc);

alter table public.telemetry_rollups enable row level security;

drop policy if exists "Owner reads telemetry rollups" on public.telemetry_rollups;
create policy "Owner reads telemetry rollups"
  on public.telemetry_rollups
  for select
  using (public.is_portfolio_owner());

create or replace function public.increment_telemetry_rollup(
  p_event_type text,
  p_target_slug text default '/'
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  clean_slug text := coalesce(nullif(trim(p_target_slug), ''), '/');
begin
  if p_event_type not in ('page_view', 'project_view', 'article_view', 'cv_download', 'lead_submit') then
    return;
  end if;
  if char_length(clean_slug) > 160 then
    clean_slug := left(clean_slug, 160);
  end if;

  insert into public.telemetry_rollups (day, event_type, target_slug, count)
  values (current_date, p_event_type, clean_slug, 1)
  on conflict (day, event_type, target_slug)
  do update set count = public.telemetry_rollups.count + 1;
end;
$$;

grant execute on function public.increment_telemetry_rollup(text, text) to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 9. Supabase Storage Buckets (Media & Documents)
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/webp', 'image/avif', 'image/png', 'image/jpeg', 'image/svg+xml']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-documents',
  'portfolio-documents',
  true,
  10485760,
  array['application/pdf']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public reads portfolio storage assets" on storage.objects;
create policy "Public reads portfolio storage assets"
  on storage.objects
  for select
  using (bucket_id in ('portfolio-media', 'portfolio-documents'));

drop policy if exists "Owner uploads portfolio storage assets" on storage.objects;
create policy "Owner uploads portfolio storage assets"
  on storage.objects
  for insert
  with check (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_portfolio_owner()
  );

drop policy if exists "Owner updates portfolio storage assets" on storage.objects;
create policy "Owner updates portfolio storage assets"
  on storage.objects
  for update
  using (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_portfolio_owner()
  )
  with check (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_portfolio_owner()
  );

drop policy if exists "Owner deletes portfolio storage assets" on storage.objects;
create policy "Owner deletes portfolio storage assets"
  on storage.objects
  for delete
  using (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_portfolio_owner()
  );
