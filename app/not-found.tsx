import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="grid gap-3">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <Link href="/" className="font-bold text-teal-deep">
        Home
      </Link>
    </div>
  );
}
