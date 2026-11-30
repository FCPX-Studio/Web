import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { cx } from "@/lib/cx";
import type { Asset } from "@/data/types";
import { AssetCard, AssetGrid, AssetPreviewPlaceholder } from "./AssetCard";

/** « Titres · 21 titres » (catégorie · nombre d'éléments). */
export async function assetMeta(asset: Asset) {
  const a = await getTranslations("Assets");
  return `${a(`types.${asset.type}`)} · ${a(`count.${asset.unit}`, { count: asset.itemCount })}`;
}

/** Visuel de l'asset : image définitive si présente, sinon aperçu animé provisoire. */
export function AssetPreview({ asset, playing, className, sizes = "(min-width: 1068px) 320px, (min-width: 734px) 50vw, 100vw" }: { asset: Asset; playing?: boolean; className?: string; sizes?: string }) {
  if (asset.cover) {
    return (
      <div className={cx("asset-thumb", className)} data-cover="">
        <Image src={asset.cover} alt={asset.name} fill sizes={sizes} placeholder="blur" className="object-cover" />
      </div>
    );
  }
  const { kind, lines, background } = asset.placeholder ?? { kind: "effect" as const };
  return <AssetPreviewPlaceholder kind={kind} lines={lines} playing={playing} className={className} style={background ? { background } : undefined} />;
}

/** Carte d'asset branchée sur le catalogue. */
export async function CatalogAssetCard({ asset }: { asset: Asset }) {
  const c = await getTranslations("Common");
  return <AssetCard href={`/assets/${asset.slug}`} name={asset.name} meta={await assetMeta(asset)} freeLabel={c("free")} preview={<AssetPreview asset={asset} />} />;
}

export function AssetCards({ assets }: { assets: Asset[] }) {
  return (
    <AssetGrid>
      {assets.map((asset) => (
        <CatalogAssetCard key={asset.slug} asset={asset} />
      ))}
    </AssetGrid>
  );
}
