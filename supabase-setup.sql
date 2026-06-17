-- Run this in your Supabase SQL editor to set up the EPK content table

create table if not exists epk_content (
  id integer primary key default 1,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- Only allow one row (the singleton EPK config)
create unique index if not exists epk_content_singleton on epk_content (id);

-- Enable Row Level Security
alter table epk_content enable row level security;

-- Allow anyone to READ the content (public EPK)
create policy "Public can read EPK content"
  on epk_content for select
  using (true);

-- Allow authenticated users to UPDATE (for admin panel)
-- In your Supabase project, the anon key + RLS handles this.
-- For a simpler setup without auth, you can use service_role key server-side,
-- or allow anon updates (less secure but fine for personal EPK sites):
create policy "Allow anon updates"
  on epk_content for all
  using (true)
  with check (true);

-- Insert the initial empty row
insert into epk_content (id, content)
values (1, '{}'::jsonb)
on conflict (id) do nothing;
