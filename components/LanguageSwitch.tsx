"use client";

import { SubmitButton } from "@/components/SubmitButton";
import type { Lang } from "@/lib/types";

export function LanguageSwitch({
  lang,
  english,
  punjabi,
  compact = false,
}: {
  lang: Lang;
  english: string;
  punjabi: string;
  compact?: boolean;
}) {
  const pad = compact ? "min-h-9 min-w-9 px-2" : "px-2.5 py-1";

  return (
    <>
      <SubmitButton
        name="lang"
        value="en"
        pendingLabel={compact ? "EN" : english}
        className={`rounded-full ${pad} ${lang === "en" ? "bg-ink text-white" : "text-muted"}`}
      >
        <span className={compact ? "sr-only" : undefined}>{english}</span>
        {compact ? <span aria-hidden="true">EN</span> : null}
      </SubmitButton>
      <SubmitButton
        name="lang"
        value="pa"
        pendingLabel={compact ? "ਪੰ" : punjabi}
        className={`rounded-full ${pad} ${lang === "pa" ? "bg-ink text-white" : "text-muted"}`}
      >
        <span className={compact ? "sr-only" : undefined}>{punjabi}</span>
        {compact ? <span aria-hidden="true">ਪੰ</span> : null}
      </SubmitButton>
    </>
  );
}
