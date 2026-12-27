create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if current_user in ('authenticated', 'anon') then
    new.role := old.role;
    new.email := old.email;
    new.id := old.id;
  end if;
  return new;
end;
$$;

create trigger protect_profile_privileges
  before update on public.profiles
  for each row execute function public.protect_profile_privileges();

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id or public.is_admin());

create table public.site_settings (
  id int primary key default 1 check (id = 1),
  store_name text not null default 'Kisan Hardware Store',
  address_en text not null default '',
  address_pa text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  hours_en text not null default '',
  hours_pa text not null default '',
  hero_kicker_en text not null default '',
  hero_kicker_pa text not null default '',
  hero_title_en text not null default '',
  hero_title_pa text not null default '',
  hero_text_en text not null default '',
  hero_text_pa text not null default '',
  about_en text not null default '',
  about_pa text not null default '',
  map_url text not null default '',
  copy_en jsonb not null default '{}'::jsonb,
  copy_pa jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_pa text not null default '',
  description_en text not null default '',
  description_pa text not null default '',
  sort_order int not null default 0,
  published boolean not null default true,
  image_path text,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  slug text not null unique,
  name_en text not null,
  name_pa text not null default '',
  description_en text not null default '',
  description_pa text not null default '',
  price numeric(10, 2),
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  path text not null,
  alt_en text not null default '',
  alt_pa text not null default '',
  sort_order int not null default 0
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  caption_en text not null default '',
  caption_pa text not null default '',
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.brands (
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

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 8 and 20),
  email text check (email is null or char_length(email) <= 120),
  message text not null check (char_length(message) between 4 and 2000),
  product_id uuid references public.products (id) on delete set null,
  locale text not null default 'en' check (locale in ('en', 'pa')),
  created_at timestamptz not null default now(),
  read_at timestamptz
);

alter table public.site_settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.gallery_images enable row level security;
alter table public.brands enable row level security;
alter table public.enquiries enable row level security;

create policy "settings_public_read" on public.site_settings for select using (true);
create policy "settings_admin_write" on public.site_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "categories_read" on public.categories for select
  using (published or public.is_admin());
create policy "categories_admin_write" on public.categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "products_read" on public.products for select
  using (published or public.is_admin());
create policy "products_admin_write" on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "product_images_read" on public.product_images for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.products
      where products.id = product_images.product_id and products.published
    )
  );
create policy "product_images_admin_write" on public.product_images for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "gallery_read" on public.gallery_images for select
  using (published or public.is_admin());
create policy "gallery_admin_write" on public.gallery_images for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "brands_read" on public.brands for select
  using (published or public.is_admin());
create policy "brands_admin_write" on public.brands for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "enquiries_insert" on public.enquiries for insert
  to anon, authenticated
  with check (true);
create policy "enquiries_admin_read" on public.enquiries for select to authenticated
  using (public.is_admin());
create policy "enquiries_admin_update" on public.enquiries for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "enquiries_admin_delete" on public.enquiries for delete to authenticated
  using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

create policy "site_images_public_read"
  on storage.objects for select
  using (bucket_id = 'site-images');

create policy "site_images_admin_insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());

create policy "site_images_admin_update"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin())
  with check (bucket_id = 'site-images' and public.is_admin());

create policy "site_images_admin_delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

insert into public.site_settings (
  id, store_name, address_en, address_pa, phone, whatsapp, hours_en, hours_pa,
  hero_kicker_en, hero_kicker_pa, hero_title_en, hero_title_pa, hero_text_en, hero_text_pa,
  about_en, about_pa, map_url
) values (
  1,
  'Kisan Hardware Store',
  'Main road, Badhni Kalan, Dist. Moga, Punjab - 142037, India',
  'ਮੁੱਖ ਸੜਕ, ਬਧਨੀ ਕਲਾਂ, ਜ਼ਿਲ੍ਹਾ ਮੋਗਾ, ਪੰਜਾਬ - 142037, ਭਾਰਤ',
  '+91 98553 55505',
  '+91 98553 55505',
  '9:00 AM to 7:00 PM, all 7 days',
  'ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 7 ਵਜੇ ਤੱਕ, ਹਫ਼ਤੇ ਦੇ ਸੱਤੇ ਦਿਨ',
  'Badhni Kalan · Moga',
  'ਬਧਨੀ ਕਲਾਂ · ਮੋਗਾ',
  'Electrical and Sanitary fittings for the home and the farm.',
  'ਘਰ ਅਤੇ ਖੇਤ ਲਈ ਬਿਜਲੀ ਅਤੇ ਸੈਨੀਟਰੀ ਫਿਟਿੰਗਾਂ।',
  'Agricultural supplies, sanitaryware, electrical goods, and everyday hardware. Visit the shop, call, or send an enquiry.',
  'ਖੇਤੀਬਾੜੀ ਦਾ ਸਮਾਨ, ਸੈਨੀਟਰੀਵੇਅਰ, ਬਿਜਲੀ ਦਾ ਸਮਾਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਹਾਰਡਵੇਅਰ। ਦੁਕਾਨ ਆਓ, ਫ਼ੋਨ ਕਰੋ ਜਾਂ ਪੁੱਛਗਿੱਛ ਭੇਜੋ।',
  'Kisan Hardware Store is on Main road, Badhni Kalan. We keep agricultural tools and fittings, sanitaryware, electrical supplies, and general hardware for homes, farms, and local work.',
  'ਕਿਸਾਨ ਹਾਰਡਵੇਅਰ ਸਟੋਰ ਮੁੱਖ ਸੜਕ, ਬਧਨੀ ਕਲਾਂ ਵਿੱਚ ਹੈ। ਅਸੀਂ ਘਰਾਂ, ਖੇਤਾਂ ਅਤੇ ਸਥਾਨਕ ਕੰਮ ਲਈ ਖੇਤੀਬਾੜੀ ਦੇ ਸੰਦ, ਸੈਨੀਟਰੀਵੇਅਰ, ਬਿਜਲੀ ਦਾ ਸਮਾਨ ਅਤੇ ਆਮ ਹਾਰਡਵੇਅਰ ਰੱਖਦੇ ਹਾਂ।',
  'https://www.google.com/maps/place/Kisan+Hardware+Store/@30.6796698,75.2939218,17z/data=!3m1!4b1!4m6!3m5!1s0x3910a3cd30f5b401:0xa2d6efd096ef2879!8m2!3d30.6796698!4d75.2939218!16s%2Fg%2F11gc16tjzb'
);

insert into public.categories (id, slug, name_en, name_pa, description_en, description_pa, sort_order, image_path) values
  ('11111111-1111-1111-1111-111111111111', 'agricultural', 'Agricultural', 'ਖੇਤੀਬਾੜੀ', 'Tools, sprayers, and fittings for farm work.', 'ਖੇਤ ਦੇ ਕੰਮ ਲਈ ਸੰਦ, ਸਪਰੇਅਰ ਅਤੇ ਫਿਟਿੰਗਾਂ।', 1, '/demo/agricultural.svg'),
  ('22222222-2222-2222-2222-222222222222', 'sanitaryware', 'Sanitaryware', 'ਸੈਨੀਟਰੀਵੇਅਰ', 'Basins, sinks, taps, and bathroom fittings.', 'ਬੇਸਿਨ, ਸਿੰਕ, ਟੂਟੀਆਂ ਅਤੇ ਬਾਥਰੂਮ ਫਿਟਿੰਗਾਂ।', 2, '/demo/sanitaryware.svg'),
  ('33333333-3333-3333-3333-333333333333', 'electrical', 'Electrical', 'ਬਿਜਲੀ', 'Bulbs, wire, switches, and fittings.', 'ਬਲਬ, ਤਾਰ, ਸਵਿੱਚ ਅਤੇ ਫਿਟਿੰਗਾਂ।', 3, '/demo/electrical.svg'),
  ('44444444-4444-4444-4444-444444444444', 'other-hardware', 'Other hardware', 'ਹੋਰ ਹਾਰਡਵੇਅਰ', 'Locks, paint supplies, fasteners, and general hardware.', 'ਤਾਲੇ, ਪੇਂਟ ਦਾ ਸਮਾਨ, ਕਿੱਲਾਂ ਅਤੇ ਆਮ ਹਾਰਡਵੇਅਰ।', 4, '/demo/other.svg');

insert into public.products (id, category_id, slug, name_en, name_pa, description_en, description_pa, price, featured, sort_order) values
  ('a1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'hand-hoe', 'Hand hoe', 'ਹੱਥ ਵਾਲੀ ਕਹੀ', 'A sturdy hand hoe for weeding and light soil work.', 'ਨਦੀਨ ਕੱਢਣ ਅਤੇ ਹਲਕੀ ਮਿੱਟੀ ਦੇ ਕੰਮ ਲਈ ਮਜ਼ਬੂਤ ਹੱਥ ਵਾਲੀ ਕਹੀ।', 280, true, 1),
  ('a1111111-1111-1111-1111-111111111112', '11111111-1111-1111-1111-111111111111', 'garden-sprayer', 'Garden sprayer', 'ਬਗੀਚੇ ਦਾ ਸਪਰੇਅਰ', 'Hand sprayer for crops, plants, and garden use.', 'ਫਸਲਾਂ, ਪੌਦਿਆਂ ਅਤੇ ਬਗੀਚੇ ਲਈ ਹੱਥ ਵਾਲਾ ਸਪਰੇਅਰ।', 650, true, 2),
  ('a1111111-1111-1111-1111-111111111113', '11111111-1111-1111-1111-111111111111', 'irrigation-pipe', 'Irrigation pipe', 'ਸਿੰਚਾਈ ਪਾਈਪ', 'Flexible pipe for watering fields and garden beds.', 'ਖੇਤਾਂ ਅਤੇ ਬਗੀਚੇ ਨੂੰ ਪਾਣੀ ਦੇਣ ਲਈ ਲਚਕਦਾਰ ਪਾਈਪ।', null, false, 3),
  ('a2222222-2222-2222-2222-222222222221', '22222222-2222-2222-2222-222222222222', 'wash-basin', 'Wash basin', 'ਵਾਸ਼ ਬੇਸਿਨ', 'Ceramic wash basin for bathroom fitting.', 'ਬਾਥਰੂਮ ਵਿੱਚ ਲਗਾਉਣ ਲਈ ਸਿਰੇਮਿਕ ਵਾਸ਼ ਬੇਸਿਨ।', 1850, true, 1),
  ('a2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'kitchen-sink', 'Kitchen sink', 'ਰਸੋਈ ਸਿੰਕ', 'Stainless kitchen sink for everyday washing.', 'ਰੋਜ਼ਾਨਾ ਧੋਣ ਲਈ ਸਟੇਨਲੈੱਸ ਰਸੋਈ ਸਿੰਕ।', 2400, false, 2),
  ('a2222222-2222-2222-2222-222222222223', '22222222-2222-2222-2222-222222222222', 'bathroom-tap', 'Bathroom tap', 'ਬਾਥਰੂਮ ਟੂਟੀ', 'Chrome tap for basin and bathroom use.', 'ਬੇਸਿਨ ਅਤੇ ਬਾਥਰੂਮ ਲਈ ਕਰੋਮ ਟੂਟੀ।', 720, true, 3),
  ('a3333333-3333-3333-3333-333333333331', '33333333-3333-3333-3333-333333333333', 'led-bulb', 'LED bulb', 'ਐਲਈਡੀ ਬਲਬ', 'Energy-saving LED bulb for home and shop lighting.', 'ਘਰ ਅਤੇ ਦੁਕਾਨ ਦੀ ਰੌਸ਼ਨੀ ਲਈ ਬਿਜਲੀ ਬਚਾਉਣ ਵਾਲਾ ਐਲਈਡੀ ਬਲਬ।', 120, true, 1),
  ('a3333333-3333-3333-3333-333333333332', '33333333-3333-3333-3333-333333333333', 'copper-wire', 'Copper wire', 'ਤਾਂਬੇ ਦੀ ਤਾਰ', 'Insulated copper wire for household electrical work.', 'ਘਰੇਲੂ ਬਿਜਲੀ ਦੇ ਕੰਮ ਲਈ ਇਨਸੁਲੇਟਿਡ ਤਾਂਬੇ ਦੀ ਤਾਰ।', null, false, 2),
  ('a3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', 'switch-board', 'Switch board', 'ਸਵਿੱਚ ਬੋਰਡ', 'Wall switch board for lights and sockets.', 'ਬੱਤੀਆਂ ਅਤੇ ਸਾਕਟਾਂ ਲਈ ਕੰਧ ਵਾਲਾ ਸਵਿੱਚ ਬੋਰਡ।', 340, false, 3),
  ('a4444444-4444-4444-4444-444444444441', '44444444-4444-4444-4444-444444444444', 'door-lock', 'Door lock', 'ਦਰਵਾਜ਼ੇ ਦਾ ਤਾਲਾ', 'Mortise lock set for wooden doors.', 'ਲੱਕੜ ਦੇ ਦਰਵਾਜ਼ਿਆਂ ਲਈ ਮੋਰਟਿਸ ਤਾਲਾ ਸੈੱਟ।', 890, true, 1),
  ('a4444444-4444-4444-4444-444444444442', '44444444-4444-4444-4444-444444444444', 'paint-brush-set', 'Paint brush set', 'ਪੇਂਟ ਬੁਰਸ਼ ਸੈੱਟ', 'Assorted brushes for walls, gates, and wood.', 'ਕੰਧਾਂ, ਗੇਟਾਂ ਅਤੇ ਲੱਕੜ ਲਈ ਵੱਖ-ਵੱਖ ਬੁਰਸ਼।', 210, false, 2),
  ('a4444444-4444-4444-4444-444444444443', '44444444-4444-4444-4444-444444444444', 'steel-nails', 'Steel nails', 'ਸਟੀਲ ਕਿੱਲਾਂ', 'Steel nails in common sizes for carpentry and repairs.', 'ਤਰਖਾਣੀ ਅਤੇ ਮੁਰੰਮਤ ਲਈ ਆਮ ਮਾਪਾਂ ਦੀਆਂ ਸਟੀਲ ਕਿੱਲਾਂ।', null, false, 3);

insert into public.product_images (product_id, path, alt_en, alt_pa, sort_order)
select id, case slug
  when 'hand-hoe' then '/demo/hoe.svg'
  when 'garden-sprayer' then '/demo/sprayer.svg'
  when 'irrigation-pipe' then '/demo/pipe.svg'
  when 'wash-basin' then '/demo/basin.svg'
  when 'kitchen-sink' then '/demo/sink.svg'
  when 'bathroom-tap' then '/demo/tap.svg'
  when 'led-bulb' then '/demo/bulb.svg'
  when 'copper-wire' then '/demo/wire.svg'
  when 'switch-board' then '/demo/switch.svg'
  when 'door-lock' then '/demo/lock.svg'
  when 'paint-brush-set' then '/demo/brush.svg'
  else '/demo/nails.svg'
end, name_en, name_pa, 1
from public.products;

insert into public.gallery_images (path, caption_en, caption_pa, sort_order) values
  ('/demo/shop-front.svg', 'Hardware for the farm and the house', 'ਖੇਤ ਅਤੇ ਘਰ ਲਈ ਹਾਰਡਵੇਅਰ', 1),
  ('/demo/shop-shelves.svg', 'Sanitary and electrical fittings', 'ਸੈਨੀਟਰੀ ਅਤੇ ਬਿਜਲੀ ਦੀਆਂ ਫਿਟਿੰਗਾਂ', 2);

insert into public.brands (id, name_en, name_pa, detail_en, detail_pa, logo_path, sort_order) values
  ('b1111111-1111-1111-1111-111111111111', 'Lubi', 'Lubi', 'Pumps', 'ਪੰਪ', '/brands/lubi.svg', 1),
  ('b1111111-1111-1111-1111-111111111112', 'Boparai', 'Boparai', 'Electrical', 'ਬਿਜਲੀ', '/brands/boparai.webp', 2),
  ('b1111111-1111-1111-1111-111111111113', 'RR Signature', 'RR Signature', 'Fans and lights', 'ਪੱਖੇ ਅਤੇ ਲਾਈਟਾਂ', '/brands/rr-signature.jpg', 3),
  ('b1111111-1111-1111-1111-111111111114', 'Aashirwad', 'Aashirwad', 'Pipe fittings', 'ਪਾਈਪ ਫਿਟਿੰਗਾਂ', '/brands/ashirvad.webp', 4),
  ('b1111111-1111-1111-1111-111111111115', 'Fine', 'Fine', 'Switches', 'ਸਵਿੱਚ', '/brands/fine.png', 5),
  ('b1111111-1111-1111-1111-111111111116', 'Nandini', 'Nandini', 'Gardening pipes', 'ਬਾਗਬਾਨੀ ਪਾਈਪ', null, 6),
  ('b1111111-1111-1111-1111-111111111117', 'Orient Electric', 'Orient Electric', 'Electrical', 'ਬਿਜਲੀ', '/brands/orient.jpg', 7),
  ('b1111111-1111-1111-1111-111111111118', 'Finolex', 'Finolex', 'Pipes and fittings', 'ਪਾਈਪ ਅਤੇ ਫਿਟਿੰਗਾਂ', '/brands/finolex.jpg', 8),
  ('b1111111-1111-1111-1111-111111111119', 'Ravindra', 'Ravindra', 'Pipes and fittings', 'ਪਾਈਪ ਅਤੇ ਫਿਟਿੰਗਾਂ', '/brands/ravindra.jpg', 9),
  ('b1111111-1111-1111-1111-111111111120', 'Havells', 'Havells', 'Electrical', 'ਬਿਜਲੀ', '/brands/havells.jpg', 10);
