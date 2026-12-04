-- Reinvent Career Supabase Schema
-- Run this SQL once in your Supabase Dashboard -> SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_contact_submissions_created_at
  on public.contact_submissions (created_at desc);

create index if not exists idx_contact_submissions_status
  on public.contact_submissions (status);

-- Stores hashed first-run admin password when ADMIN_PASSCODE env var is unset
create table if not exists public.app_admin_config (
  id text primary key,
  password_hash text not null,
  updated_at timestamptz not null default now()
);

-- Lock down direct public/anon browser access via RLS; Express server uses service_role key
alter table public.contact_submissions enable row level security;
alter table public.app_admin_config enable row level security;

-- Ensure Supabase service_role has full access to both tables
grant usage on schema public to service_role;
grant all on table public.contact_submissions to service_role;
grant all on table public.app_admin_config to service_role;
