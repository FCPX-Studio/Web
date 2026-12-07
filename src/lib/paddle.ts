"use client";

import { CheckoutEventNames, initializePaddle, type Paddle } from "@paddle/paddle-js";
import { localPricesFromPreview, type LocalPrice } from "@/data/commerce";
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

/* ---------------- Prix dans la devise du visiteur ---------------- */

/** Cache de session : un seul appel PricePreview par prix et par visite (pays du visiteur). */
const localPricesKey = "fcpx:local-prices";
const localPricesTtl = 60 * 60 * 1000;

function readLocalPrices(): Record<string, LocalPrice> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(localPricesKey) ?? "null") as { at: number; prices: Record<string, LocalPrice> } | null;
    return cached && Date.now() - cached.at < localPricesTtl ? cached.prices : {};
  } catch {
    return {};
  }
}

function writeLocalPrices(prices: Record<string, LocalPrice>) {
  try {
    sessionStorage.setItem(localPricesKey, JSON.stringify({ at: Date.now(), prices }));
  } catch {
    // Stockage indisponible (navigation privée, quota) : on refera l'appel à la prochaine page.
  }
}

/**
 * Prix des `pri_…` dans la devise du visiteur (pays déduit de son IP par Paddle), via
 * `Paddle.PricePreview` et le token client : un appel groupé, limité par IP du visiteur.
 * En cas d'échec (bloqueur, réseau, pas de token), les prix absents restent ceux du serveur.
 */
export async function previewPrices(priceIds: string[]): Promise<Record<string, LocalPrice>> {
  const cached = readLocalPrices();
  const missing = priceIds.filter((id) => !cached[id]);
  if (!missing.length) return cached;
  const paddle = await loadPaddle();
  if (!paddle) return cached;
  try {
    const { data } = await paddle.PricePreview({ items: missing.map((priceId) => ({ priceId, quantity: 1 })) });
    const prices = { ...readLocalPrices(), ...localPricesFromPreview(data) };
    writeLocalPrices(prices);
    return prices;
  } catch (error) {
    console.error("[paddle] price preview failed", error);
    return cached;
  }
}
