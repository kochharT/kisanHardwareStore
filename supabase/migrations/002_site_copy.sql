alter table public.site_settings
  add column if not exists copy_en jsonb not null default '{}'::jsonb,
  add column if not exists copy_pa jsonb not null default '{}'::jsonb;
