import type { CSSProperties, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/cx";
import { TagFree } from "@/components/ui/Badge";

export type AssetPreviewKind = "title" | "transition" | "effect" | "lower";

/**
 * Aperçu animé provisoire (joué au survol de la carte, en continu sur écran tactile).
 * Sera remplacé par le visuel définitif de chaque asset.
 */
export function AssetPreviewPlaceholder({
  kind,
  lines = [],
  playing,
  className,
  style,
}: {
  kind: AssetPreviewKind;
  lines?: string[];
  playing?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div aria-hidden="true" data-playing={playing ? "" : undefined} className={cx("asset-thumb", `preview-${kind}`, className)} style={style}>
      {kind === "title" && (
        <span className="anim">
          {lines.map((line) => (
            <b key={line}>{line}</b>
          ))}
        </span>
      )}
      {kind === "lower" && (
        <span className="anim">
          <b>{lines[0]}</b>
          <i>{lines[1]}</i>
        </span>
      )}
      {(kind === "transition" || kind === "effect") && <span className="anim" />}
    </div>
  );
}

export function AssetCard({
  href,
  name,
  meta,
  freeLabel,
  preview,
}: {
  href: string;
  name: string;
  /** Ex. « Transitions · 72 transitions » */
  meta: string;
  freeLabel: string;
  preview: ReactNode;
}) {
  return (
    <Link href={href} className="asset-card block">
      {preview}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[17px] font-semibold tracking-tight">{name}</h3>
          <p className="text-sm text-fg-muted">{meta}</p>
        </div>
        <TagFree>{freeLabel}</TagFree>
      </div>
    </Link>
  );
}

export const assetGridClass = "grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4";

export function AssetGrid({ children }: { children: ReactNode }) {
  return <div className={assetGridClass}>{children}</div>;
}
