-- Prompt Bank Phase 2: Supabase schema
-- Run this in Supabase SQL Editor, then create a public bucket named prompt-images.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  mobile text,
  role text not null default 'user' check (role in ('user', 'admin')),
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id bigserial primary key,
  name text not null unique,
  created_at timestamptz not null default now()
);

insert into public.categories (name)
values
  ('Fashion'),
  ('Anime'),
  ('Cinematic'),
  ('Product Photography'),
  ('Architecture'),
  ('Fantasy'),
  ('Cars'),
  ('Food')
on conflict (name) do nothing;

create table if not exists public.prompts (
  id text primary key,
  title text not null,
  description text,
  prompt_content text not null,
  category text not null,
  folder text,
  tags text[] not null default '{}',
  preview_image_url text,
  featured boolean not null default false,
  tested_model text,
  aspect_ratio text,
  usage_count integer not null default 0,
  copy_count integer not null default 0,
  creator_id uuid not null references public.profiles(id) on delete cascade,
  creator_name text not null,
  creator_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists prompts_creator_id_idx on public.prompts (creator_id);
create index if not exists prompts_category_idx on public.prompts (category);
create index if not exists prompts_updated_at_idx on public.prompts (updated_at desc);

alter table public.profiles enable row level security;
alter table public.prompts enable row level security;
alter table public.categories enable row level security;

create policy "Profiles are publicly readable"
on public.profiles for select
using (true);

create policy "Users can insert their own profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Categories are publicly readable"
on public.categories for select
using (true);

create policy "Prompts are publicly readable"
on public.prompts for select
using (true);

create policy "Authenticated users can create own prompts"
on public.prompts for insert
with check (auth.uid() = creator_id);

create policy "Owners can update own prompts"
on public.prompts for update
using (auth.uid() = creator_id)
with check (auth.uid() = creator_id);

create policy "Owners can delete own prompts"
on public.prompts for delete
using (auth.uid() = creator_id);

create policy "Admins can update any prompt"
on public.prompts for update
using (
  exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);

create policy "Admins can delete any prompt"
on public.prompts for delete
using (
  exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);
