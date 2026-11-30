import { cacheLife, cacheTag } from "next/cache";
import type { DataProduct, ProductType } from "./types";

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

  const base = process.env.DATA_API_URL;
  if (!base) throw new Error("DATA_API_URL is not set");

  const url = `${base.replace(/\/$/, "")}/products?type=${type}`;
  const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`DataAPI ${url} answered ${res.status}`);
  return (await res.json()) as DataProduct[];
}
