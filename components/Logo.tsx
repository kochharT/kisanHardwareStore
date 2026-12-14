import Image from "next/image";

export function Logo({ name }: { name: string }) {
  const [lead, ...rest] = name.trim().split(/\s+/);
  const tail = rest.join(" ");

  return (
    <span className="flex items-center gap-2.5">
      <span className="inline-flex size-14 shrink-0 overflow-hidden rounded-full shadow-card sm:size-[4.25rem]">
        <Image
          src="/KHS Logo.webp"
          alt=""
          width={1024}
          height={1024}
          priority
          className="size-full scale-[1.49] object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.35rem] font-extrabold tracking-tight text-ink sm:text-[1.7rem]">
          {lead}
        </span>
        {tail ? (
          <span className="mt-1 text-[0.78rem] font-extrabold tracking-[0.06em] text-teal-deep sm:text-[0.95rem]">
            {tail}
          </span>
        ) : null}
      </span>
    </span>
  );
}
