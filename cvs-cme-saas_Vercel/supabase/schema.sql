-- ============================================================
-- MedFolio — Supabase Database Schema
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Profiles ────────────────────────────────────────────────
create table if not exists profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text,
  email         text,
  specialty     text,
  title         text,
  avatar_url    text,
  plan          text not null default 'free',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table profiles enable row level security;
create policy "Users can view own profile"   on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, specialty)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.raw_user_meta_data->>'specialty'
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ── Resumes ─────────────────────────────────────────────────
create table if not exists resumes (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references profiles(id) on delete cascade,
  title       text not null default 'My CV',
  template    text not null default 'modern',
  data        jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table resumes enable row level security;
create policy "Users own their resumes" on resumes for all using (auth.uid() = user_id);

-- ── CME Entries ─────────────────────────────────────────────
create table if not exists cme_entries (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references profiles(id) on delete cascade,
  title            text not null,
  provider         text not null,
  activity_type    text,
  category         text,
  credits          numeric(5,2) not null default 1,
  completion_date  date not null,
  expiry_date      date,
  specialty        text,
  accreditation    text,
  certificate_url  text,
  notes            text,
  created_at       timestamptz not null default now()
);

alter table cme_entries enable row level security;
create policy "Users own their CME entries" on cme_entries for all using (auth.uid() = user_id);

-- ── Licenses ─────────────────────────────────────────────────
create table if not exists licenses (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid not null references profiles(id) on delete cascade,
  type           text not null,
  state          text,
  license_number text,
  issuing_body   text,
  issue_date     date,
  expiry_date    date,
  status         text not null default 'active',
  renewal_url    text,
  notes          text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

alter table licenses enable row level security;
create policy "Users own their licenses" on licenses for all using (auth.uid() = user_id);

-- ── Storage Buckets ──────────────────────────────────────────
-- Run these separately in Supabase Dashboard > Storage
-- Or via the API:
-- insert into storage.buckets (id, name, public) values ('certificates', 'certificates', true);
-- insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);

-- Storage RLS policies (after creating buckets):
-- create policy "Users upload own files" on storage.objects for insert with check (auth.uid()::text = (storage.foldername(name))[1]);
-- create policy "Users read own files"   on storage.objects for select using (auth.uid()::text = (storage.foldername(name))[1]);
-- create policy "Users delete own files" on storage.objects for delete using (auth.uid()::text = (storage.foldername(name))[1]);
