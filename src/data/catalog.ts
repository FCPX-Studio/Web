import type { Locale } from "@/i18n/routing";
import { assets } from "./assets";
import { mergeCatalog } from "./commerce";
import { fetchProducts, fetchProductsFresh, fetchVersions } from "./data-api";
import { plugins } from "./products";
import type { Asset, AssetType, ChangelogEntry, DataProduct, Plugin, PluginEntry } from "./types";

/*
 * Point d'accès unique aux données du catalogue (extensions et assets).
 * Les pages n'importent jamais directement les fichiers de données.
 *
 * Chaque produit = contenu TS (textes, médias, ordre) + produit DataAPI (version, licences),
 * joints par bundle ID. Seuls les produits présents des deux côtés sont affichés.
 */

export * from "./changelog";
export * from "./commerce";

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

/**
 * Produits mis en avant (`featured`) d'abord, complétés par les autres dans l'ordre d'affichage :
 * un produit `featured` absent de DataAPI (pas encore en vente) ne laisse pas l'accueil vide.
 */
function pickFeatured<T extends { featured?: boolean }>(items: T[], limit: number): T[] {
  return [...items.filter((i) => i.featured), ...items.filter((i) => !i.featured)].slice(0, limit);
}

/** Signalé une fois par processus (la fusion tourne à chaque rendu). */
const warned = new Set<string>();

function warnMissingContent(product: DataProduct) {
  if (warned.has(product.bundle_id)) return;
  warned.add(product.bundle_id);
  console.warn(`[catalog] DataAPI ${product.type} "${product.bundle_id}" (${product.name}) has no website content: skipped`);
}

/* ---------------- Extensions ---------------- */

/** `fresh` : lecture DataAPI sans cache (page de commande), voir `fetchProductsFresh`. */
export async function getPlugins({ fresh = false } = {}): Promise<Plugin[]> {
  const products = await (fresh ? fetchProductsFresh : fetchProducts)("plugin");
  return mergeCatalog(plugins, products, warnMissingContent).sort(byOrder);
}

/** Extensions mises en avant sur l'accueil (la première est la carte phare), voir `pickFeatured`. */
export async function getFeaturedPlugins(limit = 3): Promise<Plugin[]> {
  return pickFeatured(await getPlugins(), limit);
}

export async function getPlugin(slug: string): Promise<Plugin | undefined> {
  return (await getPlugins()).find((p) => p.slug === slug);
}

/**
 * Contenu TS des extensions seul, sans DataAPI : pour les routes qui n'ont besoin que de leurs médias
 * (icônes des emails, /email/icons). Une extension pas encore en vente y figure aussi.
 */
export function getPluginEntries(): PluginEntry[] {
  return plugins;
}

/** Historique des versions d'une extension (DataAPI), de la plus récente à la plus ancienne. */
export async function getChangelog(product: { bundleId: string }): Promise<ChangelogEntry[]> {
  return fetchVersions(product.bundleId);
}

/* ---------------- Assets ---------------- */

export async function getAssets(type?: AssetType, { fresh = false } = {}): Promise<Asset[]> {
  const products = await (fresh ? fetchProductsFresh : fetchProducts)("asset");
  const merged = mergeCatalog(assets, products, warnMissingContent);
  return merged.filter((a) => !type || a.type === type).sort(byOrder);
}

/** Assets mis en avant sur l'accueil, voir `pickFeatured`. */
export async function getFeaturedAssets(limit = 4): Promise<Asset[]> {
  return pickFeatured(await getAssets(), limit);
}

export async function getAsset(slug: string): Promise<Asset | undefined> {
  return (await getAssets()).find((a) => a.slug === slug);
}

/* ---------------- Paramètres statiques ---------------- */

/**
 * Slugs à prérendre. Avec Cache Components, generateStaticParams doit renvoyer au moins
 * un paramètre : un catalogue vide renvoie un slug qui n'existe pas (la page fait notFound()).
 */
export function staticSlugs(items: { slug: string }[]) {
  return items.length ? items.map((item) => ({ slug: item.slug })) : [{ slug: "__none__" }];
}

/* ---------------- Utilitaires ---------------- */

/** Contenu traduit d'une extension ou d'un asset. */
export function localized<T>(item: { content: Record<Locale, T> }, locale: Locale): T {
  return item.content[locale];
}

/** Pastilles de compatibilité, ex. ["Final Cut Pro 10.6+", "macOS 13+"]. */
export function requirementBadges(req: { fcp: string; macos: string }) {
  return [`Final Cut Pro ${req.fcp}+`, `macOS ${req.macos}+`];
}

const macosNames: Record<string, string> = {
  "11": "Big Sur",
  "12": "Monterey",
  "13": "Ventura",
  "14": "Sonoma",
  "15": "Sequoia",
  "26": "Tahoe",
  "27": "Golden Gate",
};

/** Nom commercial d'une version de macOS, ex. "13" → "Ventura". */
export function macosName(version: string) {
  return macosNames[version.split(".")[0]] ?? "";
}

/* ---------------- Contrôles de cohérence (au chargement du module) ---------------- */

function assertUnique(kind: string, key: string, values: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`${kind} : ${key} en double « ${value} »`);
    seen.add(value);
  }
}
assertUnique("Extension", "slug", plugins.map((p) => p.slug));
assertUnique("Asset", "slug", assets.map((a) => a.slug));
assertUnique("Produit", "bundleId", [...plugins, ...assets].map((p) => p.bundleId));
