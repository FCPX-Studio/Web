import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

/**
 * /og.png : image de partage par défaut (Open Graph / Twitter) des pages sans visuel propre.
 * Route statique, générée au build. Pas de fichier opengraph-image : son image ne serait pas
 * héritée par les pages qui définissent leur propre bloc openGraph.
 */
export async function GET() {
  const logo = await logoDataUrl();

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
          gap: 36,
          background: "radial-gradient(circle at 50% 35%, #1d1d1f 0%, #000000 70%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendu par ImageResponse, pas dans le DOM */}
        <img src={logo} width={640} height={254} alt="" />
        <div style={{ fontSize: 40, color: "#a1a1a6", letterSpacing: -0.5 }}>Professional extensions for Final Cut Pro</div>
      </div>
    ),
    { width: DEFAULT_OG_IMAGE.width, height: DEFAULT_OG_IMAGE.height },
  );
}

/** Logo blanc en data URL, mis en cache pour que la route soit prérendue au build. */
async function logoDataUrl() {
  "use cache";
  const file = await readFile(join(process.cwd(), "public/brand/fcpxstudio-logo-white.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}
