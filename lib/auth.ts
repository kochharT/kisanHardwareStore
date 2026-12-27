import { cache } from "react";
import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "./supabase/env";
import type { Profile } from "./types";

export const getProfile = cache(async (): Promise<Profile | null> => {
  if (!hasSupabaseEnv()) return null;
  const { createClient } = await import("./supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, role")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data) return null;
  return data as Profile;
});

export async function requireAdmin(nextPath = "/admin") {
  if (!hasSupabaseEnv()) return null;
  const profile = await getProfile();
  if (!profile || profile.role !== "admin") {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return profile;
}

export function safeNextPath(value: string | null | undefined) {
  const raw = String(value ?? "").trim() || "/admin";
  if (raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("://")) return raw;
  return "/admin";
}
