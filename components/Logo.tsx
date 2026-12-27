import Image from "next/image";

export function Logo({ name }: { name: string }) {
  return (
    <Image
      src="/kisan-logo.png"
      alt={name}
      width={890}
      height={336}
      priority
      className="h-14 w-auto max-w-[13rem] object-contain lg:h-[5.25rem] lg:max-w-[22rem]"
    />
  );
}
