"use client";

import { useState, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { buttonClass } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { checkoutEnabled, loadPaddle, openCheckout } from "@/lib/paddle";

/**
 * Bouton d'achat, d'essai ou de téléchargement gratuit : ouvre le checkout Paddle (overlay)
 * pour `priceId`, puis la page de commande /[locale]/order/[txn] une fois le paiement terminé.
 * Le libellé vient du prix (voir buyLabel / buyLabelKind).
 * `variant="link"` : simple lien texte (couleur d'accent, chevron, souligné au survol), comme « Voir la démo ».
 */
export function BuyButton({
  priceId,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  /** `pri_…` de la licence (DataAPI `licenses[].paddle_price_id`). */
  priceId?: string;
  variant?: "primary" | "secondary" | "link";
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
}) {
  const locale = useLocale();
  const [opening, setOpening] = useState(false);
  const disabled = !priceId || !checkoutEnabled;

  async function open() {
    if (!priceId || opening) return;
    setOpening(true);
    try {
      await openCheckout(priceId, locale);
    } finally {
      setOpening(false);
    }
  }

  return (
    <button
      type="button"
      data-price-id={priceId}
      disabled={disabled}
      aria-busy={opening || undefined}
      // Précharge Paddle.js dès l'intention (survol, focus) pour un overlay immédiat.
      onPointerEnter={disabled ? undefined : () => void loadPaddle()}
      onFocus={disabled ? undefined : () => void loadPaddle()}
      onClick={open}
      className={
        variant === "link"
          ? cx("link-chevron cursor-pointer disabled:cursor-default disabled:opacity-50", className)
          : buttonClass(variant, size, className)
      }
    >
      {children}
    </button>
  );
}
