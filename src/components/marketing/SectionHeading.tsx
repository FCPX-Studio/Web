import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Titre de section : sur-titre, titre, chapô, action.
 * `center` : tout centré, action sous le titre. `split` : texte à gauche, action à droite.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = "center",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "center" | "split";
  className?: string;
}) {
  const text = (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && <p className="type-eyebrow mb-3">{eyebrow}</p>}
      <h2 className="type-h2">{title}</h2>
      {lead && <p className={cx("type-lead mt-5", align === "center" ? "mx-auto max-w-[640px]" : "max-w-[560px]")}>{lead}</p>}
    </div>
  );

  if (align === "split") {
    return (
      <div className={cx("flex flex-wrap items-end justify-between gap-6", className)}>
        {text}
        {action}
      </div>
    );
  }
  return (
    <div className={className}>
      {text}
      {action && <div className="mt-4 text-center">{action}</div>}
    </div>
  );
}
