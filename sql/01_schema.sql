-- 01_schema.sql
-- Run this first, in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- Creates the reviews table with its rules ("constraints") and turns on Row Level Security.

create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  reviewer_name text not null check (char_length(reviewer_name) between 1 and 40),
  rating        integer not null check (rating between 1 and 5),
  comment       text not null check (char_length(comment) between 10 and 500),
  consent       boolean not null check (consent = true),   -- "you may show my review on the site"
  status        text not null default 'pending'
                check (status in ('pending', 'approved', 'rejected'))
);

-- With RLS on and no policies, nobody can read or write anything.
-- The policy files (02 or 03) then open up exactly what each role may do.
alter table public.reviews enable row level security;
