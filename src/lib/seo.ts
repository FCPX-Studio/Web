import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { getLocale } from "next-intl/server";
import { site } from "@/config/site";
import type { Commercial } from "@/data/types";
import { paidLicenses } from "@/data/commerce";
import { routing, type Locale } from "@/i18n/routing";
import { mediaHref } from "@/lib/media";

/** URL de base du site, sans barre finale (ex. https://fcpxstudio.shop). */
export const baseUrl = site.url.replace(/\/$/, "");

/** URL absolue d'un chemin du site ("/…") ; les URLs complètes sont renvoyées telles quelles. */
export function absoluteUrl(path: string) {
  return /^https?:\/\//.test(path) ? path : `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Image de partage par défaut (1200×630), servie par app/og.png/route.tsx. */
export const DEFAULT_OG_IMAGE = { url: "/og.png", width: 1200, height: 630 };

/** Image de partage : import statique, image déjà dimensionnée, ou chemin /public / média R2. */
export type ShareImage = StaticImageData | { url: string; width: number; height: number } | string;

/** Image de partage d'une extension (icône sur fond accent), servie par app/og/extensions/[slug]/route.tsx. */
export const extensionShareImage = (slug: string): ShareImage => ({ ...DEFAULT_OG_IMAGE, url: `/og/extensions/${slug}` });

function resolveShareImage(image: ShareImage) {
  if (typeof image === "string") return { url: mediaHref(image) };
  if ("src" in image) return { url: image.src, width: image.width, height: image.height };
  return image;
}

const OG_LOCALES: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

/**
 * Variantes hreflang d'une page : une URL par langue + x-default (langue par défaut).
 * `path` sans préfixe de langue ("" pour l'accueil, "/extensions"…). `base` = "" pour des URLs relatives.
 */
export function languageAlternates(path: string, base = ""): Record<string, string> {
  const languages: Record<string, string> = Object.fromEntries(routing.locales.map((l) => [l, `${base}/${l}${path}`]));
  languages["x-default"] = `${base}/${routing.defaultLocale}${path}`;
  return languages;
}

type PageSeo = {
  /** Chemin sans préfixe de langue : "" pour l'accueil, "/extensions/depth-studio"… */
  path: string;
  title: string;
  description: string;
  /** Image de partage (import statique, chemin /public ou média R2). Image par défaut sinon. */
  image?: ShareImage;
};

/**
 * Métadonnées SEO d'une page indexable : titre, description, canonical, hreflang, Open Graph et Twitter.
 * Les URLs relatives sont complétées par `metadataBase` (layout). Le fusionnement des métadonnées
 * étant superficiel, chaque page doit fournir son propre bloc openGraph complet.
 */
export async function pageMetadata({ path, title, description, image }: PageSeo): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const url = `/${locale}${path}`;
  const ogImage = image === undefined ? DEFAULT_OG_IMAGE : resolveShareImage(image);

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      url,
      title,
      description,
      images: [ogImage],
    },
    // Titre, description et image sont repris de openGraph.
    twitter: { card: "summary_large_image" },
  };
}

/* ---------------- Données structurées (JSON-LD, schema.org) ---------------- */

type ProductSchemaInput = {
  name: string;
  description: string;
  path: string;
  category: string;
  image?: ShareImage;
  commercial: Commercial;
};

/** Schéma Product d'une extension ou d'un asset, avec une offre par licence (essais exclus). */
export async function productJsonLd({ name, description, path, category, image, commercial }: ProductSchemaInput) {
  const locale = await getLocale();
  const url = absoluteUrl(`/${locale}${path}`);
  const imageUrl = image === undefined ? undefined : absoluteUrl(resolveShareImage(image).url);
  const offers = paidLicenses(commercial).map((license) => ({
    "@type": "Offer",
    name: license.name,
    price: (license.price / 100).toFixed(2),
    priceCurrency: license.currency_code,
    availability: "https://schema.org/InStock",
    url,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url,
    category,
    ...(imageUrl && { image: imageUrl }),
    brand: { "@type": "Brand", name: site.name },
    ...(offers.length && { offers: offers.length === 1 ? offers[0] : offers }),
  };
}

/** Schémas Organization + WebSite de l'accueil. */
export async function siteJsonLd(description: string) {
  const locale = await getLocale();
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: baseUrl,
      logo: absoluteUrl("/brand/fcpxstudio-icon-360.png"),
      email: site.contactEmail,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: absoluteUrl(`/${locale}`),
      inLanguage: locale,
      description,
    },
  ];
}
