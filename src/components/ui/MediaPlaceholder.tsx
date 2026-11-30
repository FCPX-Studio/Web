import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

/** Emplacement de vidéo / capture tant que le contenu réel n'existe pas. */
export function MediaPlaceholder({ label, className, style }: { label?: string; className?: string; style?: CSSProperties }) {
  return <div className={cx("media-ph", className)} data-label={label} style={style} aria-hidden="true" />;
}
