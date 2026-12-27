"use client";

import { useEffect, useId, useState } from "react";
import { PendingLink } from "@/components/PendingLink";

export function MobileMenu({
  links,
  menuLabel,
  closeLabel,
}: {
  links: { href: string; label: string }[];
  menuLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="pressable inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : menuLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="grid gap-1" aria-hidden="true">
          <span className={`block h-0.5 w-4 rounded-full bg-ink transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-4 rounded-full bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-4 rounded-full bg-ink transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </span>
      </button>
      {open ? (
        <nav
          id={panelId}
          className="absolute inset-x-0 top-full border-b border-line bg-white px-3.5 py-2 shadow-card"
          data-edit="copy:nav"
        >
          <div className="mx-auto grid max-w-[1100px] gap-1">
            {links.map((link) => (
              <PendingLink
                key={link.href}
                href={link.href}
                spinner
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-ink hover:bg-ice"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </PendingLink>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
