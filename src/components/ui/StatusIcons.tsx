import type { CSSProperties } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

/**
 * Icône d'application : l'image fournie (`src`, voir `extensionIcon`), sinon une icône
 * provisoire teintée par la couleur produit.
 */
export function AppIcon({ src, accent, className }: { src?: string; accent?: string; className?: string }) {
  if (src) return <Image src={src} alt="" width={144} height={144} className={cx("app-icon-image", className)} />;
  return <div aria-hidden="true" className={cx("app-icon", className)} style={accent ? ({ "--product-accent": accent } as CSSProperties) : undefined} />;
}

/** Pastille verte de confirmation. */
export function CheckBadge() {
  return (
    <div aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-full bg-[#28c840] text-white">
      <Icon name="check" strokeWidth={2.5} className="size-7" />
    </div>
  );
}
