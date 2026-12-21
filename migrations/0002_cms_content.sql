-- Admin-managed public site content (Draft -> Publish workflow).
-- Stores overrides for hero, company identity, FAQs, reviews, portfolio projects,
-- service descriptions, and per-route SEO metadata layered over code defaults.

create table if not exists cms_site_content (
  id text primary key default 'singleton',
  draft jsonb not null default '{}'::jsonb,
  published jsonb not null default '{}'::jsonb,
  updated_by text,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);
