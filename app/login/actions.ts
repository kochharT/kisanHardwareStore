"use server";

import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export async function confirmAdmin(): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!hasSupabaseEnv()) return { ok: false, error: "Supabase is not configured yet." };
  const profile = await getProfile();
  if (!profile || profile.role !== "admin") {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return { ok: false, error: "This account is not an admin." };
  }
  return { ok: true };
}

export async function signOut() {
  if (!hasSupabaseEnv()) return;
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
