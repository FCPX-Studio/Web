import type { Commercial, DataProduct, ProductLicense, VersionFile } from "./types";

/*
 * Logique pure du catalogue : fusion contenu TS + DataAPI, choix des licences, formats.
 * Sans dépendance à Next.js (testée par Vitest, utilisable côté client).
 */

/**
 * Fusionne le contenu TS avec les produits DataAPI, par bundle ID.
 * - Produit DataAPI sans contenu TS : ignoré (signalé via `onMissingContent`).
 * - Contenu TS sans produit DataAPI : masqué (produit caché, archivé ou pas encore synchronisé).
 */
export function mergeCatalog<E extends { bundleId: string }>(
  entries: readonly E[],
  products: readonly DataProduct[],
  onMissingContent: (product: DataProduct) => void = () => {},
): (E & Commercial)[] {
  const byBundle = new Map(entries.map((entry) => [entry.bundleId, entry]));
  const merged: (E & Commercial)[] = [];
  for (const product of products) {
    const entry = byBundle.get(product.bundle_id);
    if (!entry) {
      onMissingContent(product);
      continue;
    }
    merged.push({ ...entry, version: product.version, licenses: product.licenses });
  }
  return merged;
}

/* ---------------- Licences ---------------- */

/** Licence d'essai (prix d'essai du même produit), s'il y en a une. */
export function trialLicense(item: Commercial): ProductLicense | undefined {
  return item.licenses.find((l) => l.is_trial);
}

/** Licences hors essai, de la moins chère à la plus chère. */
export function paidLicenses(item: Commercial): ProductLicense[] {
  return item.licenses.filter((l) => !l.is_trial).sort((a, b) => a.price - b.price);
}

/** Licence proposée par défaut : la moins chère hors essai (le prix à 0 d'un asset). */
export function mainLicense(item: Commercial): ProductLicense | undefined {
  return paidLicenses(item)[0];
}

/** Libellé du bouton d'achat selon le prix (« Start free trial », « Get it free », « Buy »). */
export type BuyLabelKind = "trial" | "free" | "buy";

export function buyLabelKind(license: ProductLicense): BuyLabelKind {
  if (license.is_trial) return "trial";
  return license.price === 0 ? "free" : "buy";
}

/* ---------------- Prix localisés (Paddle PricePreview) ---------------- */

/** Prix dans la devise du visiteur, même convention que `ProductLicense` (unités mineures). */
export type LocalPrice = Pick<ProductLicense, "price" | "currency_code">;

/** Devises sans centimes chez Paddle : leurs montants sont en unités entières (« 6403 » = ¥6,403). */
const zeroDecimalCurrencies = new Set(["JPY", "KRW"]);

/**
 * Réponse de `Paddle.PricePreview` → prix localisé par `pri_…`, TTC (`totals.total`, ce que
 * le checkout facturera). Les montants sont ramenés en centimes, comme ceux de DataAPI.
 */
export function localPricesFromPreview(data: {
  currencyCode: string;
  details: { lineItems: { price: { id: string }; quantity: number; totals: { total: string } }[] };
}): Record<string, LocalPrice> {
  const factor = zeroDecimalCurrencies.has(data.currencyCode) ? 100 : 1;
  const prices: Record<string, LocalPrice> = {};
  for (const item of data.details.lineItems) {
    const total = Number(item.totals.total) / (item.quantity || 1);
    if (Number.isFinite(total)) prices[item.price.id] = { price: Math.round(total * factor), currency_code: data.currencyCode };
  }
  return prices;
}

/* ---------------- Formats ---------------- */

/** Prix d'une licence dans la langue du site, sans décimales inutiles (« 79 € », « €79 », « €49.50 »). */
export function formatPrice(license: Pick<ProductLicense, "price" | "currency_code">, locale: string) {
  return priceFormat(license, locale).format(license.price / 100);
}

/**
 * Même prix découpé en morceaux : `cents` = séparateur décimal + centimes (« .95 », « ,95 »),
 * à afficher en plus petit. Leur concaténation donne exactement `formatPrice`.
 */
export function formatPriceParts(license: Pick<ProductLicense, "price" | "currency_code">, locale: string) {
  const parts: { text: string; cents: boolean }[] = [];
  for (const part of priceFormat(license, locale).formatToParts(license.price / 100)) {
    const cents = part.type === "decimal" || part.type === "fraction";
    const last = parts.at(-1);
    if (last && last.cents === cents) last.text += part.value;
    else parts.push({ text: part.value, cents });
  }
  return parts;
}

function priceFormat(license: Pick<ProductLicense, "price" | "currency_code">, locale: string) {
  const whole = license.price % 100 === 0;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: license.currency_code,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

const sizeUnits = [
  { unit: "gigabyte", bytes: 1024 ** 3 },
  { unit: "megabyte", bytes: 1024 ** 2 },
  { unit: "kilobyte", bytes: 1024 },
] as const;

/** Taille de téléchargement dans la langue du site : 50331648 → « 48 MB » / « 48 Mo ». */
export function localizedSize(bytes: number | null | undefined, locale: string): string | undefined {
  if (bytes == null || bytes < 0) return undefined;
  const { unit, bytes: base } = sizeUnits.find((u) => bytes >= u.bytes) ?? sizeUnits[sizeUnits.length - 1];
  const value = bytes / base;
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit,
    unitDisplay: "short",
    maximumFractionDigits: value < 10 ? 1 : 0,
  }).format(value);
}

/** Extension du fichier téléchargé (chemin ou URL), ex. ".pkg". */
export function fileExtension(path: string) {
  const name = path.slice(path.lastIndexOf("/") + 1);
  const dot = name.lastIndexOf(".");
  return dot <= 0 ? "" : name.slice(dot);
}

/* ---------------- Liens ---------------- */

/**
 * Lien direct vers le fichier de la version courante sur R2 (pas de redirection).
 * Chaque segment du chemin est encodé (espaces, #, ?), les slashes sont conservés.
 */
export function downloadHref(downloadPath: string) {
  const path = downloadPath.split("/").map(encodeURIComponent).join("/");
  return `${process.env.NEXT_PUBLIC_DOWNLOAD_URL ?? ""}/${path}`;
}

/**
 * Lien de téléchargement d'une version : `download_url` de DataAPI tel quel, sinon l'ancien `download_path`
 * passé par `downloadHref()` (transition, voir `VersionFile`). undefined = aucun fichier, pas de bouton.
 */
export function versionHref(version: VersionFile): string | undefined {
  if (version.download_url) return version.download_url;
  return version.download_path ? downloadHref(version.download_path) : undefined;
}
