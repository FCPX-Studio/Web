import { buyLabelKind, formatPrice } from "@/data/commerce";
import type { ProductLicense } from "@/data/types";

/** Traducteur next-intl (namespace déjà choisi). */
type T = (key: string, values?: Record<string, string | number>) => string;

/**
 * Libellé du bouton d'une licence (namespace Common) : essai → « Start free trial »,
 * prix 0 → « Get it free », sinon « Buy — 79 € ». Jamais la description du prix.
 */
export function buyLabel(license: ProductLicense, c: T, locale: string) {
  switch (buyLabelKind(license)) {
    case "trial":
      return c("startTrial");
    case "free":
      return c("getFree");
    default:
      return c("buyPrice", { price: formatPrice(license, locale) });
  }
}

/** Conditions d'une licence (namespace Product) : « Lifetime access », « 365-day license ». */
export function licenseTerms(license: ProductLicense, t: T) {
  return license.life_duration_days == null
    ? t("spec.licenseValue")
    : t("spec.licenseTimedValue", { days: license.life_duration_days });
}
