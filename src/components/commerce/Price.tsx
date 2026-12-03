import { Fragment } from "react";
import { formatPrice, formatPriceParts } from "@/data/commerce";
import type { ProductLicense } from "@/data/types";

type PriceProps = { license: Pick<ProductLicense, "price" | "currency_code">; locale: string };

/** Prix formaté, centimes (et séparateur décimal) en plus petit : $39.95 → $39<small>.95</small>. */
export function Price({ license, locale }: PriceProps) {
  return (
    <span className="whitespace-nowrap">
      {formatPriceParts(license, locale).map((part, i) =>
        part.cents ? (
          <span key={i} className="price-cents">
            {part.text}
          </span>
        ) : (
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </span>
  );
}

/**
 * Texte traduit contenant un prix (« Buy — $39.95 », « From $39.95 ») : le prix y est
 * remplacé par <Price />. Sans prix dans le texte, il est rendu tel quel.
 */
export function PriceText({ text, license, locale }: PriceProps & { text: string }) {
  const [before, ...rest] = text.split(formatPrice(license, locale));
  if (!rest.length) return text;
  return (
    <>
      {before}
      <Price license={license} locale={locale} />
      {rest.join(formatPrice(license, locale))}
    </>
  );
}
