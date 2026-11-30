import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/cx";

/** Lien texte avec chevron : « En savoir plus › ». */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx("link-chevron", className)}>
      {children}
    </Link>
  );
}

/** Même rendu sans lien, pour l'intérieur d'une carte déjà cliquable. */
export function ChevronLabel({ children }: { children: ReactNode }) {
  return <span className="link-chevron">{children}</span>;
}
