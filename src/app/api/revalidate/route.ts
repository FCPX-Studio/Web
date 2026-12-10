import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CATALOG_TAG } from "@/data/data-api";

/**
 * POST /api/revalidate : vide le cache du catalogue (version, téléchargement, prix) dès qu'il change.
 * Appelé par PaddleSync après l'écriture d'un produit ou d'une licence, avec
 * `Authorization: Bearer <REVALIDATE_SECRET>`. Sans appel, le cache se renouvelle seul en 5 minutes.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "revalidation is not configured" }, { status: 503 });
  if (!sameSecret(request.headers.get("authorization") ?? "", `Bearer ${secret}`)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  // expire: 0 : la visite suivante relit DataAPI (jamais l'ancienne version, même une fois).
  revalidateTag(CATALOG_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}

/** Comparaison en temps constant (les empreintes ont toujours la même longueur). */
function sameSecret(received: string, expected: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(received), digest(expected));
}
