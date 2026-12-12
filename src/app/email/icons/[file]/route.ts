import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { getPluginEntries } from "@/data/catalog";
import { EMAIL_ICON_SIZE, emailIconFile, emailIconSource } from "@/lib/media";

/** Une icône par extension qui en a une (`icon: true`), générée au build. */
export async function generateStaticParams() {
  const files = getPluginEntries()
    .filter((p) => p.icon)
    .map((p) => ({ file: emailIconFile(p.bundleId) }));
  // Avec Cache Components, au moins un paramètre : celui-ci renvoie 404
  return files.length ? files : [{ file: "__none__.png" }];
}

/**
 * /email/icons/<bundleId>.png : icône d'une extension pour les emails (EmailTalker), en PNG de 128 px.
 * Les emails ne peuvent pas utiliser le webp de /public : Outlook ne l'affiche pas, et 1024 px est trop lourd.
 * 404 pour un bundle ID inconnu ou une extension sans icône : EmailTalker vérifie l'URL et n'affiche alors rien.
 * Hors du proxy next-intl (le chemin contient un point).
 */
export async function GET(_request: Request, { params }: RouteContext<"/email/icons/[file]">) {
  const png = await emailIconPng(params.then((p) => p.file));
  if (!png) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(png, "base64"), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
  });
}

/** PNG en base64 (valeur sérialisable pour le cache), ou null. Mis en cache pour être prérendu au build. */
async function emailIconPng(file: Promise<string>): Promise<string | null> {
  "use cache";
  const source = emailIconSource(await file, getPluginEntries());
  if (!source) return null;
  const png = await sharp(await readFile(join(process.cwd(), "public", source)))
    .resize(EMAIL_ICON_SIZE, EMAIL_ICON_SIZE)
    .png()
    .toBuffer();
  return png.toString("base64");
}
