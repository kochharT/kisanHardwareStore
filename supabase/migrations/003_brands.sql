create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_pa text not null default '',
  detail_en text not null default '',
  detail_pa text not null default '',
  logo_path text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.brands enable row level security;

drop policy if exists "brands_read" on public.brands;
create policy "brands_read" on public.brands for select
  using (published or public.is_admin());

drop policy if exists "brands_admin_write" on public.brands;
create policy "brands_admin_write" on public.brands for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

grant select on table public.brands to anon, authenticated;
grant insert, update, delete on table public.brands to authenticated;

insert into public.brands (id, name_en, name_pa, detail_en, detail_pa, logo_path, sort_order)
values
  ('b1111111-1111-1111-1111-111111111111', 'Lubi', 'Lubi', 'Pumps', 'ਪੰਪ', '/brands/lubi.svg', 1),
  ('b1111111-1111-1111-1111-111111111112', 'Boparai', 'Boparai', 'Electrical', 'ਬਿਜਲੀ', '/brands/boparai.webp', 2),
  ('b1111111-1111-1111-1111-111111111113', 'RR Signature', 'RR Signature', 'Fans and lights', 'ਪੱਖੇ ਅਤੇ ਲਾਈਟਾਂ', '/brands/rr-signature.jpg', 3),
  ('b1111111-1111-1111-1111-111111111114', 'Aashirwad', 'Aashirwad', 'Pipe fittings', 'ਪਾਈਪ ਫਿਟਿੰਗਾਂ', '/brands/ashirvad.webp', 4),
  ('b1111111-1111-1111-1111-111111111115', 'Fine', 'Fine', 'Switches', 'ਸਵਿੱਚ', '/brands/fine.png', 5),
  ('b1111111-1111-1111-1111-111111111116', 'Nandini', 'Nandini', 'Gardening pipes', 'ਬਾਗਬਾਨੀ ਪਾਈਪ', null, 6),
  ('b1111111-1111-1111-1111-111111111117', 'Orient Electric', 'Orient Electric', 'Electrical', 'ਬਿਜਲੀ', '/brands/orient.jpg', 7),
  ('b1111111-1111-1111-1111-111111111118', 'Finolex', 'Finolex', 'Pipes and fittings', 'ਪਾਈਪ ਅਤੇ ਫਿਟਿੰਗਾਂ', '/brands/finolex.jpg', 8),
  ('b1111111-1111-1111-1111-111111111119', 'Ravindra', 'Ravindra', 'Pipes and fittings', 'ਪਾਈਪ ਅਤੇ ਫਿਟਿੰਗਾਂ', '/brands/ravindra.jpg', 9),
  ('b1111111-1111-1111-1111-111111111120', 'Havells', 'Havells', 'Electrical', 'ਬਿਜਲੀ', '/brands/havells.jpg', 10)
on conflict (id) do nothing;
