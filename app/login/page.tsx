import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { safeNextPath } from "@/lib/auth";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);

  return (
    <div className="bg-card shadow-card mx-auto grid max-w-md gap-4 rounded-[22px] border border-line p-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Admin sign in</h1>
      <p className="text-sm text-muted">Use the store admin account. New accounts are created in Supabase.</p>
      <LoginForm nextPath={nextPath} configured={hasSupabaseEnv()} />
    </div>
  );
}
