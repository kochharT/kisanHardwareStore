# Kisan Hardware Store

Catalog site for Kisan Hardware Store, Main road, Badhni Kalan, Dist. Moga, Punjab. Visitors can browse agricultural, sanitaryware, electrical, and other hardware in English or Punjabi, then call or WhatsApp the shop.

**Stack:** Next.js 15 (App Router) · React · Tailwind · Supabase · Vercel

Colours live in `app/globals.css`. Change the variables at the top of that file to restyle the site.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3002](http://localhost:3002).

For Google and other search listings, set `NEXT_PUBLIC_SITE_URL` to the public site address, then submit `/sitemap.xml` in Google Search Console after the site is live.

Without Supabase keys, the public pages use the built-in sample catalog. Admin edits need a Supabase project.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migrations/001_initial.sql` in the SQL editor. If the project already exists, also run `002_site_copy.sql` and `003_brands.sql`.
3. Copy the project URL and anon key into `.env.local`.
4. In Authentication, create the admin user with email and password. Turn off public sign-ups if that setting is available.
5. Promote that user:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

6. Sign in at `/login`, then manage categories, products, brands, images, gallery, and settings at `/admin`.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Home |
| `/products` | All products |
| `/categories/[slug]` | Category list |
| `/products/[slug]` | Product detail, call, and WhatsApp |
| `/about` | About the store |
| `/contact` | Call, WhatsApp, address, and hours |
| `/login` | Admin sign in |
| `/admin` | Admin console |
