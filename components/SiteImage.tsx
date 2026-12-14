import Image from "next/image";
import { imageSrc, isLocalImage } from "@/lib/images";

export function SiteImage({
  path,
  alt,
  className,
}: {
  path: string | null | undefined;
  alt: string;
  className?: string;
}) {
  const src = imageSrc(path);
  if (!src) {
    return <div className={`bg-peach-soft ${className ?? ""}`} aria-hidden="true" />;
  }

  if (isLocalImage(src) || src.endsWith(".svg")) {
    return (
      // Local SVGs and stored SVG placeholders are served as plain images.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={className} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      className={className}
    />
  );
}
