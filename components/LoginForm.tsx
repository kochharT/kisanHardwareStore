"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm({ nextPath, configured }: { nextPath: string; configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    router.prefetch(nextPath);
  }, [nextPath, router]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setError("");
    if (!configured) {
      setError("Supabase is not configured yet.");
      return;
    }

    setPending(true);
    try {
      const supabase = createClient();
      const email = String(formData.get("email") ?? "").trim();
      const password = String(formData.get("password") ?? "");
      const { data, error: signError } = await supabase.auth.signInWithPassword({ email, password });
      if (signError || !data.user) {
        setError("Could not sign in. Check the email and password.");
        setPending(false);
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileError || profile?.role !== "admin") {
        await supabase.auth.signOut();
        setError("This account is not an admin.");
        setPending(false);
        return;
      }

      window.location.assign(nextPath);
    } catch {
      setError("Could not sign in. Check the email and password.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-bold">
        Email
        <input
          name="email"
          type="email"
          required
          disabled={pending}
          className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
        />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        Password
        <input
          name="password"
          type="password"
          required
          disabled={pending}
          className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="bg-cta shadow-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold text-white disabled:opacity-80"
      >
        {pending ? <span className="btn-spinner" aria-hidden="true" /> : null}
        {pending ? "Signing in…" : "Sign in"}
      </button>
      {error ? <p className="text-sm font-bold text-peach-ink">{error}</p> : null}
    </form>
  );
}
