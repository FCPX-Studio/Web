import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Asset, AssetPreview } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";
import { AssetPreviewPlaceholder } from "./AssetCard";

const gridClass = "asset-items grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4";
const sizes = "(min-width: 1068px) 300px, (min-width: 734px) 25vw, 50vw";

/** Vignette 16:9 d'un élément ; `more` recouvre l'image d'un « +X » (éléments non affichés). */
function Shot({ preview, more, moreLabel }: { preview: AssetPreview; more?: number; moreLabel?: string }) {
  return (
    <li className="asset-item">
      <div className="asset-thumb">
        <Image src={preview.src} alt={more ? "" : preview.name} fill sizes={sizes} className="object-cover" />
        {more ? (
          <span className="asset-more" aria-label={moreLabel}>
            +{more}
          </span>
        ) : null}
      </div>
      {!more && <p className="mt-2.5 text-sm font-medium">{preview.name}</p>}
    </li>
  );
}

/**
 * Contenu du pack (« Ce qui est inclus ») :
 * - par catégorie, avec les premières vignettes et un « +X » s'il y en a plus ;
 * - élément par élément, avec sa vignette ;
 * - sans vignette (ex. LUT) : aperçu animé provisoire.
 */
export async function AssetItems({ asset }: { asset: Asset }) {
  const t = await getTranslations("Asset");
  const a = await getTranslations("Assets");
  const count = (n: number) => a(`count.${asset.unit}`, { count: n });

  const groups = asset.items.filter((item) => item.previews?.length);
  if (groups.length) {
    return (
      <div className="space-y-14">
        {groups.map((group) => {
          const previews = group.previews!;
          const total = group.count ?? previews.length;
          // Plus d'éléments que de vignettes : la dernière vignette porte le « +X ».
          const more = total > previews.length ? total - previews.length + 1 : 0;
          return (
            <Reveal key={group.name}>
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h3 className="text-[21px] font-semibold tracking-tight">{group.name}</h3>
                <p className="text-sm text-fg-muted">{count(total)}</p>
              </div>
              <ul className={gridClass}>
                {previews.map((preview, i) => {
                  const isMore = more > 0 && i === previews.length - 1;
                  return <Shot key={preview.src} preview={preview} more={isMore ? more : undefined} moreLabel={isMore ? t("more", { count: more }) : undefined} />;
                })}
              </ul>
            </Reveal>
          );
        })}
      </div>
    );
  }

  const placeholder = asset.placeholder ?? { kind: "effect" as const };
  return (
    <Reveal>
      <ul className={gridClass}>
        {asset.items.map((item) =>
          item.preview ? (
            <Shot key={item.name} preview={{ name: item.name, src: item.preview }} />
          ) : (
            <li key={item.name} className="asset-item">
              <AssetPreviewPlaceholder
                kind={placeholder.kind}
                lines={placeholder.kind === "lower" ? [item.name, asset.name] : [item.name.split(" ")[0]]}
                style={placeholder.background ? { background: placeholder.background } : undefined}
              />
              <p className="mt-2.5 text-sm font-medium">{item.name}</p>
              {item.count && <p className="text-sm text-fg-muted">{count(item.count)}</p>}
            </li>
          ),
        )}
      </ul>
    </Reveal>
  );
}
