"use client";

import { CheckoutEventNames, initializePaddle, type Paddle } from "@paddle/paddle-js";
import { bindPendingSecret, createClaim, storePendingSecret } from "./claim";

/*
 * Checkout Paddle (overlay), même flux pour tout prix : payant, essai ou gratuit, extension ou asset.
 * L'environnement Paddle doit être celui que le backend synchronise (un backend = un environnement).
 */

const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
const environment = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === "production" ? "production" : "sandbox";

/** Le checkout est utilisable (token client configuré). */
export const checkoutEnabled = Boolean(token);

/** Langue du site au moment de l'ouverture du checkout (pour l'URL de la page de commande). */
let checkoutLocale = "en";
let paddlePromise: Promise<Paddle | undefined> | undefined;

function onCheckoutCompleted(paddle: Paddle | undefined, txn: string) {
  bindPendingSecret(txn);
  paddle?.Checkout.close();
  // Navigation complète (pas next/navigation) : la page de commande charge avec sa propre CSP,
  // sans Paddle.js ni aucun autre script tiers. Le txn peut être dans l'URL, le secret jamais.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- navigation complète voulue (CSP)
  window.location.assign(`/${checkoutLocale}/order/${encodeURIComponent(txn)}`);
}

/**
 * Paddle.js, chargé une seule fois à la première demande.
 * Un échec (bloqueur, réseau) est définitif jusqu'au rechargement de la page : @paddle/paddle-js
 * garde sa promesse rejetée et la balise <script> en échec, un nouvel essai échouerait aussitôt.
 */
export function loadPaddle(): Promise<Paddle | undefined> {
  if (!token) return Promise.resolve(undefined);
  paddlePromise ??= initializePaddle({
    token,
    environment,
    eventCallback: (event) => {
      if (event.name === CheckoutEventNames.CHECKOUT_COMPLETED && event.data?.transaction_id) {
        void paddlePromise?.then((paddle) => onCheckoutCompleted(paddle, event.data!.transaction_id));
      }
    },
  }).catch((error: unknown) => {
    console.error("[paddle] failed to load Paddle.js", error);
    return undefined;
  });
  return paddlePromise;
}

/**
 * Ouvre le checkout d'un prix. Le secret de claim est tiré et mémorisé avant l'ouverture ;
 * seul son hash part chez Paddle (customData), et revient par le webhook signé.
 */
export async function openCheckout(priceId: string, locale: string): Promise<boolean> {
  const paddle = await loadPaddle();
  if (!paddle) return false;
  checkoutLocale = locale;
  const { secret, hash } = await createClaim();
  storePendingSecret(secret);
  paddle.Checkout.open({
    items: [{ priceId, quantity: 1 }],
    customData: { claim_hash: hash },
    settings: { displayMode: "overlay", locale, allowLogout: false },
  });
  return true;
}
