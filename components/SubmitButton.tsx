"use client";

import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingLabel,
  className,
  name,
  value,
  formAction,
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
  name?: string;
  value?: string;
  formAction?: (formData: FormData) => void | Promise<void>;
}) {
  const { pending } = useFormStatus();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!pending) setActive(false);
  }, [pending]);

  const busy = pending && active;

  return (
    <button
      type="submit"
      name={name}
      value={value}
      formAction={formAction}
      disabled={pending}
      aria-busy={busy}
      onClick={(event) => {
        const form = event.currentTarget.form;
        if (form && !form.checkValidity()) return;
        setActive(true);
      }}
      className={`inline-flex items-center justify-center gap-2 ${className ?? ""}`}
    >
      {busy ? <span className="btn-spinner" aria-hidden="true" /> : null}
      {busy ? (pendingLabel ?? children) : children}
    </button>
  );
}
