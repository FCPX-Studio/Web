import { cacheLife, cacheTag } from "next/cache";
import type { ChangelogEntry, DataProduct, ProductType } from "./types";

/*
 * Lecture du catalogue DataAPI, côté serveur uniquement (pas de CORS, jamais depuis le navigateur).
 * DATA_API_URL = base de l'API, ex. https://api.fcpxstudio.shop/data/v1
 */

/** Tag de cache du catalogue : `revalidateTag("catalog")` force une relecture. */
export const CATALOG_TAG = "catalog";

/**
 * Produits affichables d'un type (non archivés, avec une version et au moins une licence).
 * Mis en cache 5 minutes. Une erreur est levée (et rien n'est mis en cache) si DataAPI
 * ne répond pas : un build échoue plutôt que de publier un catalogue vide.
 */
export async function fetchProducts(type: ProductType): Promise<DataProduct[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  cacheTag(CATALOG_TAG);
  return requestProducts(type);
}

/**
 * Même lecture, sans cache : pour la page de commande, dont le lien de téléchargement doit
 * pointer sur la version tout juste achetée. Repli sur le cache si DataAPI ne répond pas.
 */
export async function fetchProductsFresh(type: ProductType): Promise<DataProduct[]> {
  try {
    return await requestProducts(type);
  } catch (error) {
    console.error(`[catalog] fresh DataAPI read failed, using the cached catalog:`, error);
    return fetchProducts(type);
  }
}

/**
 * Historique des versions d'un produit, de la plus récente à la plus ancienne.
 * Même cache et même tag que le catalogue (vidé par /api/revalidate). Produit inconnu ou masqué
 * (404) : liste vide. Toute autre erreur est levée, comme pour le catalogue.
 */
export async function fetchVersions(bundleId: string): Promise<ChangelogEntry[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  cacheTag(CATALOG_TAG);
  const res = await request(`/products/${encodeURIComponent(bundleId)}/versions`, { allowNotFound: true });
  return res ? ((await res.json()) as ChangelogEntry[]) : [];
}

async function requestProducts(type: ProductType): Promise<DataProduct[]> {
  const res = await request(`/products?type=${type}`);
  return (await res!.json()) as DataProduct[];
}

/** GET sur DataAPI. `allowNotFound` : un 404 renvoie null au lieu de lever une erreur. */
async function request(path: string, { allowNotFound = false } = {}): Promise<Response | null> {
  const base = process.env.DATA_API_URL;
  if (!base) throw new Error("DATA_API_URL is not set");

  const url = `${base.replace(/\/$/, "")}${path}`;
  const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(10_000) });
  if (allowNotFound && res.status === 404) return null;
  if (!res.ok) throw new Error(`DataAPI ${url} answered ${res.status}`);
  return res;
}
