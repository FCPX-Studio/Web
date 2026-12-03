import type { CSSProperties, ReactNode } from "react";
import { ChevronLabel } from "@/components/ui/TextLink";
import Image, { type StaticImageData } from "next/image";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { AppIcon } from "@/components/ui/StatusIcons";
import { GlassLink } from "./GlassLink";

export type ProductCardProps = {
  href: string;
  name: string;
  tagline: string;
  description: string;
  /** Prix déjà formaté pour la locale (ex. « 79 € »). */
  price?: ReactNode;
  /** Couleur propre au produit (eyebrow, halo, reflet de bordure). */
  accent: string;
  /** Vidéo ou image ; placeholder par défaut. */
  media?: ReactNode;
  /** Icône d'application fournie (voir `extensionIcon`), centrée sur le visuel. */
  icon?: string;
  /** Bannière importée (voir `PluginEntry.banner`), atténuée sous le dégradé du placeholder. */
  banner?: StaticImageData;
  learnMoreLabel: string;
};

/** Carte produit premium : texte centré en haut, visuel en bas, survol « liquid glass ». */
export function ProductCard({ href, name, tagline, description, price, accent, media, icon, banner, learnMoreLabel }: ProductCardProps) {
  return (
    <GlassLink
      href={href}
      className="product-card"
      style={{ "--product-accent": accent } as CSSProperties}
    >
      <div className="product-card-media">
        {!media && banner && <Image src={banner} alt="" fill sizes="(width >= 45.875rem) 50vw, 100vw" className="product-card-banner" />}
        {media ?? <MediaPlaceholder />}
        {icon && <AppIcon src={icon} className="product-card-icon" />}
      </div>
      <div className="product-card-body">
        <p className="type-eyebrow">{name}</p>
        <h3 className="type-h3 -mt-1">{tagline}</h3>
        <p className="max-w-[440px] text-balance text-fg-muted">{description}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {price && <span className="text-[21px] font-semibold tracking-tight">{price}</span>}
          <ChevronLabel>{learnMoreLabel}</ChevronLabel>
        </div>
      </div>
    </GlassLink>
  );
}

/** Grille de deux colonnes (une dernière carte seule est centrée). */
export function ProductGrid({ children }: { children: ReactNode }) {
  return <div className="product-grid">{children}</div>;
}
