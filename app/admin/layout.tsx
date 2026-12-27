import type { Metadata } from "next";
import { signOut } from "@/app/login/actions";
import { PendingLink } from "@/components/PendingLink";
import { SubmitButton } from "@/components/SubmitButton";
import { requireAdmin } from "@/lib/auth";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/preview", label: "Edit site" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/brands", label: "Brands" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!hasSupabaseEnv()) {
    return (
      <div className="bg-card shadow-card rounded-[22px] border border-line p-6">
        <h1 className="text-3xl font-extrabold">Admin</h1>
        <p className="mt-2 text-sm text-muted">
          Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, run the migration, and sign in as an admin to manage the shop.
        </p>
      </div>
    );
  }

  await requireAdmin();

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight">Admin</h1>
        <form action={signOut}>
          <SubmitButton
            pendingLabel="Signing out…"
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-extrabold"
          >
            Sign out
          </SubmitButton>
        </form>
      </div>
      <nav className="flex flex-wrap gap-2">
        {links.map((link) => (
          <PendingLink
            key={link.href}
            href={link.href}
            spinner
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-bold text-muted hover:text-teal-deep"
          >
            {link.label}
          </PendingLink>
        ))}
      </nav>
      {children}
    </div>
  );
}
