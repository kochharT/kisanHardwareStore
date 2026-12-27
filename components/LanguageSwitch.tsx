"use client";

import { SubmitButton } from "@/components/SubmitButton";
import type { Lang } from "@/lib/types";

export function LanguageSwitch({
  lang,
  english,
  punjabi,
}: {
  lang: Lang;
  english: string;
  punjabi: string;
}) {
  return (
    <>
      <SubmitButton
        name="lang"
        value="en"
        pendingLabel={english}
        className={`rounded-full px-2.5 py-1 ${lang === "en" ? "bg-ink text-white" : "text-muted"}`}
      >
        {english}
      </SubmitButton>
      <SubmitButton
        name="lang"
        value="pa"
        pendingLabel={punjabi}
        className={`rounded-full px-2.5 py-1 ${lang === "pa" ? "bg-ink text-white" : "text-muted"}`}
      >
        {punjabi}
      </SubmitButton>
    </>
  );
}
