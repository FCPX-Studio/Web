import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { buttonClass } from "@/components/ui/Button";
import { AppIcon } from "@/components/ui/StatusIcons";

/**
 * Carte compacte d'un produit de la commande : icône, nom et infos sur une ligne, bouton à droite
 * (sous le nom sur mobile), puis les clés ou l'état de la licence (`children`) en pleine largeur.
 */
export function DownloadPanel({
  name,
  meta,
  href,
  downloadLabel,
  accent,
  icon,
  cover,
  children,
}: {
  name: string;
  /** Ex. « Version 1.2.0 · Personal License · .pkg » */
  meta: string;
  /** Absent pour un produit hors catalogue (pas de fichier connu) : pas de bouton. */
  href?: string;
  downloadLabel: string;
  accent: string;
  /** Icône d'application fournie (voir `extensionIcon`). */
  icon?: string;
  /** Cover d'un asset (16:10), affichée à la place de l'icône. */
  cover?: StaticImageData;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[640px] space-y-4 rounded-[var(--radius-card)] bg-card p-5 text-left sm:p-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {cover ? (
          <Image src={cover} alt="" sizes="77px" placeholder="blur" className="aspect-[16/10] h-12 w-auto shrink-0 rounded-lg object-cover" />
        ) : (
          <AppIcon src={icon} accent={accent} className="size-12 shrink-0 rounded-xl" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold">{name}</p>
          <p className="text-sm text-fg-muted">{meta}</p>
        </div>
        {/* Lien direct vers le fichier (R2), pas de navigation client */}
        {href && (
          <a href={href} className={buttonClass("primary", "sm", "w-full sm:w-auto")}>
            {downloadLabel}
          </a>
        )}
      </div>
      {children}
    </div>
  );
}
