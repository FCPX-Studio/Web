"use client";

import { Fragment } from "react";
import { formatPrice, formatPriceParts } from "@/data/commerce";
import type { ProductLicense } from "@/data/types";
import { useLocalPrice } from "./LocalPriceProvider";

type PriceProps = { license: Pick<ProductLicense, "price" | "currency_code" | "paddle_price_id">; locale: string };

/**
 * Prix formaté, centimes (et séparateur décimal) en plus petit : $39.95 → $39<small>.95</small>.
 * Rendu d'abord avec le prix du serveur, puis dans la devise du visiteur une fois connue
 * (Paddle PricePreview, voir LocalPriceProvider). Un prix gratuit n'est jamais localisé.
 */
export function Price({ license, locale }: PriceProps) {
  const local = useLocalPrice(license.paddle_price_id, license.price > 0);
  return (
    <span className="whitespace-nowrap">
      {formatPriceParts(local ?? license, locale).map((part, i) =>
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
