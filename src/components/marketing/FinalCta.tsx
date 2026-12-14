import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Appel à l'action de fin de page : titre, chapô, actions, mention. */
export function FinalCta({
  title,
  lead,
  actions,
  note,
  before,
  accent = "#2997ff",
  compactTop,
}: {
  title: ReactNode;
  lead?: ReactNode;
  actions: ReactNode;
  note?: ReactNode;
  /** Élément au-dessus du titre (icône produit…) */
  before?: ReactNode;
  accent?: string;
  /** Marge du haut réduite au tiers : la section suit une autre section sombre (page produit). */
  compactTop?: boolean;
}) {
  return (
    <section
      className={cx("surface-dark hero-glow", compactTop ? "pt-[calc(var(--section-y)/3)] pb-(--section-y)" : "section-y")}
      style={{ "--product-accent": accent } as CSSProperties}>
      <div className="wrap text-center">
        {before && <div className="mb-6 flex justify-center">{before}</div>}
        <h2 className="type-h2">{title}</h2>
        {lead && <p className="type-lead mx-auto mt-5 max-w-[640px]">{lead}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">{actions}</div>
        {note && <p className="mt-4 text-sm text-fg-muted">{note}</p>}
      </div>
    </section>
  );
}
