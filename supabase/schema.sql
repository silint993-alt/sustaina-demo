-- Sustaina MVP Database Schema
-- Run this in your Supabase SQL editor to set up the database.

-- ─── Hotels ──────────────────────────────────────────────────────────────────

create table if not exists hotels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  location text not null,
  room_count integer not null default 0,
  occupancy_pct numeric(5, 2) not null default 0,
  reporting_period text not null default '2025',
  parent_brand text,
  currency text not null default 'AUD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table hotels enable row level security;

create policy "Users can manage their own hotel"
  on hotels for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ─── Documents ────────────────────────────────────────────────────────────────

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references hotels(id) on delete cascade not null,
  file_name text not null,
  file_url text not null,
  doc_type text not null default 'other',
  upload_date timestamptz not null default now(),
  extraction_status text not null default 'pending',
  analysis_status text not null default 'pending'
);

alter table documents enable row level security;

create policy "Users can manage documents for their hotel"
  on documents for all
  using (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  )
  with check (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  );

-- ─── Audit Results ────────────────────────────────────────────────────────────

create table if not exists audit_results (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references hotels(id) on delete cascade not null,
  run_date timestamptz not null default now(),
  findings jsonb not null default '[]',
  esg_risk_score integer not null default 0,
  greenwashing_risk_score integer not null default 0
);

alter table audit_results enable row level security;

create policy "Users can manage audit results for their hotel"
  on audit_results for all
  using (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  )
  with check (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  );

-- ─── ESG Reports ──────────────────────────────────────────────────────────────

create table if not exists esg_reports (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references hotels(id) on delete cascade not null,
  period text not null,
  framework text not null default 'AASB S2 + GRI-aligned',
  sections jsonb not null default '[]',
  report_readiness_score integer not null default 0,
  status text not null default 'draft',
  generated_at timestamptz not null default now()
);

alter table esg_reports enable row level security;

create policy "Users can manage ESG reports for their hotel"
  on esg_reports for all
  using (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  )
  with check (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  );

-- ─── Communication Outputs ────────────────────────────────────────────────────

create table if not exists communication_outputs (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references hotels(id) on delete cascade not null,
  output_type text not null,
  brief text not null default '',
  draft text not null default '',
  greenwashing_flags jsonb not null default '{}',
  revised_draft text not null default '',
  created_at timestamptz not null default now()
);

alter table communication_outputs enable row level security;

create policy "Users can manage communication outputs for their hotel"
  on communication_outputs for all
  using (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  )
  with check (
    hotel_id in (
      select id from hotels where user_id = auth.uid()
    )
  );

-- ─── Storage bucket for documents ─────────────────────────────────────────────
-- Run this separately in Supabase dashboard or via the Storage API:
-- Create a private bucket called "hotel-documents"
-- Set per-property folder isolation using RLS policies on the bucket.
