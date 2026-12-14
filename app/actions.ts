"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { isLang, LANG_COOKIE } from "@/lib/i18n";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export async function setLanguage(formData: FormData) {
  const lang = String(formData.get("lang") ?? "");
  if (!isLang(lang)) return;
  const store = await cookies();
  store.set(LANG_COOKIE, lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
}

export type EnquiryResult = { ok: true } | { ok: false; error: string };

function clip(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function submitEnquiry(
  _prev: EnquiryResult | null,
  formData: FormData,
): Promise<EnquiryResult> {
  const honeypot = clip(formData.get("company"), 80);
  if (honeypot) return { ok: true };

  const name = clip(formData.get("name"), 80);
  const phone = clip(formData.get("phone"), 20);
  const email = clip(formData.get("email"), 120);
  const message = clip(formData.get("message"), 2000);
  const productId = clip(formData.get("product_id"), 80);
  const locale = clip(formData.get("locale"), 8) === "pa" ? "pa" : "en";

  if (name.length < 2 || phone.length < 8 || message.length < 4) {
    return { ok: false, error: "invalid" };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "invalid" };
  }

  if (!hasSupabaseEnv()) return { ok: true };

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").insert({
    name,
    phone,
    email: email || null,
    message,
    product_id: /^[0-9a-f-]{36}$/i.test(productId) ? productId : null,
    locale,
  });

  if (error) return { ok: false, error: "save" };
  return { ok: true };
}
