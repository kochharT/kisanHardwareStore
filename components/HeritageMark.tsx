import type { Copy } from "@/lib/i18n";

export function HeritageMark({ copy, lang }: { copy: Copy; lang: string }) {
  const punjabi = lang === "pa";

  return (
    <span className="heritage-seal" data-edit="copy:since1975" aria-label={copy.since1975}>
      <span className="heritage-seal-ring">
        {punjabi ? (
          <>
            <span className="heritage-seal-year">1975</span>
            <span className="heritage-seal-since">ਤੋਂ</span>
          </>
        ) : (
          <>
            <span className="heritage-seal-since">Since</span>
            <span className="heritage-seal-year">1975</span>
          </>
        )}
      </span>
    </span>
  );
}
