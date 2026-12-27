"use client";

import Link from "next/link";
import { useLinkStatus } from "next/link";

function PendingBody({
  children,
  spinner,
}: {
  children: React.ReactNode;
  spinner?: boolean;
}) {
  const { pending } = useLinkStatus();

  return (
    <>
      {pending && spinner ? <span className="btn-spinner" aria-hidden="true" /> : null}
      {children}
      {pending ? <span hidden data-pending="true" /> : null}
    </>
  );
}

export function PendingLink({
  href,
  className,
  children,
  spinner = false,
  ...props
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  spinner?: boolean;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={`pressable ${className ?? ""}`} {...props}>
      <PendingBody spinner={spinner}>{children}</PendingBody>
    </Link>
  );
}
