import type { Metadata } from "next";
import { PendingLink } from "@/components/PendingLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="grid gap-3">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <PendingLink href="/" spinner className="inline-flex items-center gap-1.5 font-bold text-teal-deep">
        Home
      </PendingLink>
    </div>
  );
}
