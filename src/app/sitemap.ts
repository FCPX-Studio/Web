import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getAssets, getPlugins } from "@/data/catalog";
import { LEGAL_DOCS } from "@/data/legal";
import { routing } from "@/i18n/routing";

const baseUrl = site.url.replace(/\/$/, "");
const localeUrl = (locale: string, path: string) => `${baseUrl}/${locale}${path}`;

/**
 * /sitemap.xml : une entrée par page et par langue, chacune avec ses variantes hreflang
 * (x-default = langue par défaut). Exclus : /order/* et /reel-lab (noindex).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [plugins, assets] = await Promise.all([getPlugins(), getAssets()]);

  const paths = [
    "",
    "/extensions",
    ...plugins.map((p) => `/extensions/${p.slug}`),
    "/assets",
    ...assets.map((a) => `/assets/${a.slug}`),
    "/support",
    "/contact",
    ...LEGAL_DOCS.map((doc) => `/legal/${doc}`),
  ];

  return paths.flatMap((path) => {
    const languages: Record<string, string> = Object.fromEntries(
      routing.locales.map((locale) => [locale, localeUrl(locale, path)]),
    );
    languages["x-default"] = localeUrl(routing.defaultLocale, path);

    return routing.locales.map((locale) => ({
      url: localeUrl(locale, path),
      alternates: { languages },
    }));
  });
}
