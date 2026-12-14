"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { confirmAdmin } from "@/app/login/actions";

export function LoginForm({ nextPath, configured }: { nextPath: string; configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(formData: FormData) {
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
      const { error: signError } = await supabase.auth.signInWithPassword({ email, password });
      if (signError) {
        setError("Could not sign in. Check the email and password.");
        return;
      }
      const result = await confirmAdmin();
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.push(nextPath);
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={onSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-bold">
        Email
        <input name="email" type="email" required className="rounded-xl border border-line bg-white px-3 py-2 font-medium" />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        Password
        <input name="password" type="password" required className="rounded-xl border border-line bg-white px-3 py-2 font-medium" />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="bg-cta shadow-cta min-h-11 rounded-full px-5 text-sm font-extrabold text-white"
      >
        Sign in
      </button>
      {error ? <p className="text-sm font-bold text-peach-ink">{error}</p> : null}
    </form>
  );
}
