import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { localized } from "./catalog";

/** Contenu traduit d'une extension ou d'un asset dans la langue de la requête (composants serveur). */
export async function getLocaleContent<T>(item: { content: Record<Locale, T> }): Promise<T> {
  return localized(item, (await getLocale()) as Locale);
}
