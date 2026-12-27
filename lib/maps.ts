export const SHOP_MAP_URL =
  "https://www.google.com/maps/place/Kisan+Hardware+Store/@30.6796698,75.2939218,17z/data=!3m1!4b1!4m6!3m5!1s0x3910a3cd30f5b401:0xa2d6efd096ef2879!8m2!3d30.6796698!4d75.2939218!16s%2Fg%2F11gc16tjzb";

const PLACEHOLDER_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Kisan+Hardware+Store+Main+road+Badhni+Kalan+Moga+Punjab+142037";

export function resolveMapUrl(value: string | null | undefined) {
  const url = (value ?? "").trim();
  if (!url || url === PLACEHOLDER_MAP_URL || !url.startsWith("https://")) return SHOP_MAP_URL;
  return url;
}
