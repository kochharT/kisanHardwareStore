"use client";

import { usePathname } from "next/navigation";

export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const adminArea = pathname.startsWith("/admin") || pathname === "/login";

  return (
    <>
      {adminArea ? null : header}
      <main className="mx-auto min-h-[70vh] w-full max-w-[1100px] px-3.5 py-5 sm:px-4 sm:py-6">
        {children}
      </main>
      {footer}
    </>
  );
}
