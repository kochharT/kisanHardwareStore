import { cookies } from "next/headers";
import { isLang, LANG_COOKIE } from "./i18n";
import type { Lang } from "./types";

export async function getLang(): Promise<Lang> {
  const store = await cookies();
  const value = store.get(LANG_COOKIE)?.value;
  return isLang(value) ? value : "en";
}
