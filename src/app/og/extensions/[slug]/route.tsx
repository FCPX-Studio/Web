import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getPlugin, getPlugins, staticSlugs } from "@/data/catalog";
import { extensionIconSrc } from "@/lib/media";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export async function generateStaticParams() {
  return staticSlugs(await getPlugins());
}

/**
 * /og/extensions/<slug> : image de partage d'une extension (Open Graph / Twitter), générée au build.
 * Icône de l'application et nom sur fond noir, avec un halo de la couleur d'accent du produit.
 */
export async function GET(_request: Request, { params }: RouteContext<"/og/extensions/[slug]">) {
  const plugin = await getPlugin((await params).slug);
  if (!plugin) return new Response("Not found", { status: 404 });
  const icon = plugin.icon ? await iconDataUrl(extensionIconSrc(plugin.slug)) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          backgroundColor: "#000000",
          backgroundImage: `radial-gradient(ellipse 80% 70% at 50% 100%, ${rgba(plugin.accent, 0.45)} 0%, ${rgba(plugin.accent, 0)} 70%)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendu par ImageResponse, pas dans le DOM */}
        {icon && <img src={icon} width={340} height={340} alt="" />}
        <div style={{ fontSize: icon ? 60 : 110, color: "#ffffff", letterSpacing: -1 }}>{plugin.name}</div>
      </div>
    ),
    { width: DEFAULT_OG_IMAGE.width, height: DEFAULT_OG_IMAGE.height },
  );
}

/**
 * Icône (webp de /public) convertie en PNG data URL : ImageResponse ne lit pas le webp.
 * Mise en cache pour que la route soit prérendue au build.
 */
async function iconDataUrl(path: string) {
  "use cache";
  const png = await sharp(await readFile(join(process.cwd(), "public", path))).resize(680).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** "#30d158" → "rgba(48, 209, 88, 0.45)". */
function rgba(hex: string, alpha: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
