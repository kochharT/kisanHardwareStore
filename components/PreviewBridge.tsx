"use client";

import { useEffect } from "react";

export function PreviewBridge() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const inFrame = window.self !== window.top;
    if (!inFrame && params.get("preview") !== "1") return;

    document.body.classList.add("preview-editing");

    function keepPreview(href: string) {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return href;
      url.searchParams.set("preview", "1");
      return `${url.pathname}${url.search}${url.hash}`;
    }

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const editable = target?.closest("[data-edit]");
      const languageButton = target?.closest("button[name='lang']");
      if (editable && !languageButton) {
        event.preventDefault();
        event.stopPropagation();
        const id = editable.getAttribute("data-edit");
        if (id) {
          window.parent.postMessage({ type: "kisan-edit", id }, window.location.origin);
        }
        return;
      }

      const link = target?.closest("a");
      if (!link || link.target === "_blank") return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("tel:") || href.startsWith("https://wa.me/")) return;
      if (href.startsWith("http") && !href.startsWith(window.location.origin)) return;
      event.preventDefault();
      window.location.assign(keepPreview(href));
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.body.classList.remove("preview-editing");
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
