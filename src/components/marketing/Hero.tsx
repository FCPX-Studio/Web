import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Hero sombre centré, avec halo de couleur.
 * `full` : plein écran (accueil, page produit) ; sinon hero compact (catalogues).
 */
export function Hero({
  before,
  eyebrow,
  eyebrowMuted,
  title,
  lead,
  actions,
  note,
  badges,
  media,
  accent = "#2997ff",
  full,
  titleClassName,
}: {
  /** Élément au-dessus du sur-titre (icône produit…) */
  before?: ReactNode;
  eyebrow?: ReactNode;
  eyebrowMuted?: boolean;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  badges?: ReactNode;
  media?: ReactNode;
  accent?: string;
  full?: boolean;
  titleClassName?: string;
}) {
  return (
    <section
      className={cx(
        "surface-dark hero-glow overflow-hidden text-center",
        full ? "flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center gap-12 py-16" : "py-20 lg:py-28",
      )}
      style={{ "--product-accent": accent } as CSSProperties}
    >
      <div className="wrap space-y-5">
        {before && <div className="flex justify-center">{before}</div>}
        {eyebrow && <p className={cx("type-eyebrow", eyebrowMuted && "text-fg-muted")}>{eyebrow}</p>}
        <h1 className={cx("type-display", titleClassName)}>{title}</h1>
        {lead && <p className="type-lead mx-auto max-w-[640px]">{lead}</p>}
        {actions && <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-3">{actions}</div>}
        {note && <p className="text-sm text-fg-muted">{note}</p>}
        {badges && <div className="pt-1">{badges}</div>}
      </div>
      {media && <div className="wrap-wide">{media}</div>}
    </section>
  );
}
