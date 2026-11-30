/*
 * Claim secret d'une commande (voir _plans/license-delivery.md).
 *
 * Avant le checkout, le navigateur tire 32 octets aléatoires (le secret) et envoie à Paddle
 * claim_hash = hex(SHA-256(les 32 octets)), pas le hash du texte hexadécimal. Le secret reste
 * dans sessionStorage de l'onglet ; la page de commande l'envoie une fois à EventAPI (POST,
 * jamais dans l'URL) pour récupérer les clés de licence.
 */

/** Clé sessionStorage du secret en attente (checkout ouvert, transaction encore inconnue). */
export const PENDING_KEY = "claim:pending";

/** Clé sessionStorage du secret d'une transaction. */
export const claimKey = (txn: string) => `claim:${txn}`;

/** Forme d'un ID de transaction Paddle, comme EventAPI la valide (sinon 422). */
export const TXN_PATTERN = /^txn_[a-z\d]{26}$/;

const SECRET_PATTERN = /^[0-9a-f]{64}$/;

export function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function fromHex(hex: string) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

/** claim_hash d'un secret (64 hex) : hex minuscule de SHA-256 de ses 32 octets. */
export async function claimHash(secretHex: string) {
  const digest = await crypto.subtle.digest("SHA-256", fromHex(secretHex));
  return toHex(new Uint8Array(digest));
}

/** Nouveau secret (32 octets aléatoires, en 64 hex) et son hash. */
export async function createClaim() {
  const secret = toHex(crypto.getRandomValues(new Uint8Array(32)));
  return { secret, hash: await claimHash(secret) };
}

/* ---------------- sessionStorage (peut être indisponible : navigation privée, stockage bloqué) ---------------- */

function storage(): Storage | undefined {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

/** Mémorise le secret du checkout qui s'ouvre. */
export function storePendingSecret(secret: string) {
  try {
    storage()?.setItem(PENDING_KEY, secret);
  } catch {
    // Sans stockage, la page de commande affichera le message e-mail.
  }
}

/** Checkout terminé : le secret en attente devient celui de la transaction. */
export function bindPendingSecret(txn: string) {
  try {
    const s = storage();
    const secret = s?.getItem(PENDING_KEY);
    if (!s || !secret) return;
    s.setItem(claimKey(txn), secret);
    s.removeItem(PENDING_KEY);
  } catch {
    // idem
  }
}

/**
 * Secret d'une transaction. Repli unique sur le secret en attente : l'overlay peut être
 * fermé avant `checkout.completed`. Conservé pour la vie de l'onglet (les rechargements
 * fonctionnent pendant l'heure de rétention de l'événement).
 */
export function readSecret(txn: string): string | undefined {
  try {
    const s = storage();
    if (!s) return undefined;
    let secret = s.getItem(claimKey(txn));
    if (!secret) {
      secret = s.getItem(PENDING_KEY);
      if (secret) {
        s.setItem(claimKey(txn), secret);
        s.removeItem(PENDING_KEY);
      }
    }
    return secret && SECRET_PATTERN.test(secret) ? secret : undefined;
  } catch {
    return undefined;
  }
}

/* ---------------- Route de claim d'EventAPI ---------------- */

/** Une ligne de la commande (`OrderLicensed.items`). */
export type ClaimedItem = {
  paddle_item_id: string;
  quantity: number;
  product: { bundle_id: string; name: string; type: "plugin" | "asset"; version: string | null };
  license: {
    paddle_price_id: string;
    name: string;
    description: string | null;
    activation_seats: number;
    life_duration_days: number | null;
    is_trial: boolean;
  };
  /** Une par unité. Vide pour un essai, un asset ou une ligne non livrée (remboursée). */
  keys: { license_key: string; item_index: number; expires_at: string | null }[];
};

/**
 * `licenses` : les lignes de la commande. `forbidden` : le secret ne correspond pas.
 * `unavailable` : pas de réponse exploitable (en attente, limites, réseau…) → message e-mail.
 */
export type ClaimResult = { status: "licenses"; items: ClaimedItem[] } | { status: "forbidden" } | { status: "unavailable" };

/**
 * Une seule requête (EventAPI attend jusqu'à 20 s l'événement de la commande), sans nouvelle tentative.
 */
export async function claimOrder(txn: string, secret: string, signal?: AbortSignal): Promise<ClaimResult> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ""}/events/v1/web/orders/${txn}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ claim_secret: secret }),
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal,
    });
    if (res.status === 422) console.error("[order] claim request rejected (422): malformed transaction ID or secret");
    if (!res.ok) return { status: "unavailable" };
    const body = (await res.json()) as { status: string; items?: ClaimedItem[] | null };
    if (body.status === "licenses") return { status: "licenses", items: body.items ?? [] };
    if (body.status === "forbidden") return { status: "forbidden" };
    return { status: "unavailable" };
  } catch {
    // Réseau, CORS, délai dépassé (`signal`), réponse illisible : message e-mail.
    return { status: "unavailable" };
  }
}
