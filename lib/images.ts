export function imageSrc(path: string | null | undefined): string | null {
  if (!path?.trim()) return null;
  const value = path.trim();
  if (value.startsWith("/")) return value;
  if (value.startsWith("https://") || value.startsWith("http://")) return null;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return null;
  return `${base.replace(/\/$/, "")}/storage/v1/object/public/site-images/${value}`;
}

export function isLocalImage(src: string) {
  return src.startsWith("/");
}
