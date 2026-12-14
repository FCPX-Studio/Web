import type { MetadataRoute } from "next";
import { getAssets, getPlugins } from "@/data/catalog";
import { LEGAL_DOCS } from "@/data/legal";
import { routing } from "@/i18n/routing";
import { baseUrl, languageAlternates } from "@/lib/seo";

/**
 * /sitemap.xml : une entrée par page et par langue, chacune avec ses variantes hreflang
 * (x-default = langue par défaut). Exclus : /order/* et /reel-lab (noindex).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [plugins, assets] = await Promise.all([getPlugins(), getAssets()]);

  const paths = [
    "",
    "/extensions",
    ...plugins.flatMap((p) => [`/extensions/${p.slug}`, `/extensions/${p.slug}/changelog`]),
    "/assets",
    ...assets.map((a) => `/assets/${a.slug}`),
    "/support",
    "/contact",
    ...LEGAL_DOCS.map((doc) => `/legal/${doc}`),
  ];

  return paths.flatMap((path) => {
    const languages = languageAlternates(path, baseUrl);
    return routing.locales.map((locale) => ({ url: `${baseUrl}/${locale}${path}`, alternates: { languages } }));
  });
}
