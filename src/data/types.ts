import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";
import type { IconName } from "@/components/ui/Icon";

/** Valeur traduite dans chaque langue du site. */
export type Localized<T> = Record<Locale, T>;

/* ---------------- Catalogue DataAPI (faits commerciaux, synchronisés depuis Paddle) ---------------- */

/** `type` d'un produit côté DataAPI (≠ AssetType, le filtre du catalogue d'assets). */
export type ProductType = "plugin" | "asset";

/**
 * Fichier d'une version (DataAPI). Transition : DataAPI passe de `download_path` (relatif à
 * NEXT_PUBLIC_DOWNLOAD_URL) à `download_url` (URL publique complète). Le site accepte les deux, lus par
 * `versionHref()` ; `download_path` disparaîtra une fois DataAPI déployé.
 */
export type VersionFile = {
  /** URL publique du fichier sur R2, à lier telle quelle, ex. "https://download.fcpxstudio.shop/trim-assist/TrimAssist-1.2.0.pkg". */
  download_url?: string;
  /** Ancien format : relatif à NEXT_PUBLIC_DOWNLOAD_URL, ex. "trim-assist/TrimAssist-1.2.0.pkg". */
  download_path?: string;
};

/** Version courante d'un produit (DataAPI). */
export type ProductVersion = VersionFile & {
  /** Ex. "1.2.0". */
  label: string;
  release_date: string;
  /** Octets, null si inconnue. */
  download_size: number | null;
};

/**
 * Une version publiée d'un produit (DataAPI `GET /products/{bundle_id}/versions`, de la plus récente à la plus ancienne).
 * `download_size` : optionnel tant que DataAPI ne le renvoie pas.
 */
export type ChangelogEntry = VersionFile & {
  /** Ex. "1.2.0". */
  label: string;
  /** Notes de version en anglais, une modification par ligne. null = aucune note. */
  description: string | null;
  release_date: string;
  /** Octets, null si inconnue. */
  download_size?: number | null;
};

/** Licence en vente = prix Paddle non archivé (essais et gratuits inclus). */
export type ProductLicense = {
  /** `pri_…`, ouvre le checkout Paddle. */
  paddle_price_id: string;
  /** Ex. "2 seats", "14-day trial". */
  name: string;
  /** Non affichée sur le site. */
  description: string | null;
  /** Prix unitaire en unités mineures (centimes), 0 si gratuit. */
  price: number;
  /** ISO 4217, ex. "EUR". */
  currency_code: string;
  activation_seats: number;
  /** Durée de l'essai pour un essai, sinon durée de la licence (null = à vie). */
  life_duration_days: number | null;
  is_trial: boolean;
};

/** Produit tel que renvoyé par DataAPI (`GET /data/v1/products`). */
export type DataProduct = {
  bundle_id: string;
  name: string;
  type: ProductType;
  version: ProductVersion;
  /** Jamais vide, du moins cher au plus cher (essai / gratuit d'abord). */
  licenses: ProductLicense[];
};

/** Ce que le catalogue fusionné ajoute au contenu TS. */
export type Commercial = Pick<DataProduct, "version" | "licenses">;

export type Requirements = {
  /** Version minimale de Final Cut Pro, ex. "10.6". */
  fcp: string;
  /** Version minimale de macOS, ex. "13". */
  macos: string;
  appleSilicon?: boolean;
  intel?: boolean;
  /** Mémoire (unifiée) recommandée, en Go, ex. 16. Affichée dans les caractéristiques si renseignée. */
  memoryGb?: number;
};

/**
 * Base du contenu TS de tout produit (extension ou asset).
 * Les faits commerciaux (prix, version, téléchargement, sièges) viennent de DataAPI.
 */
export type ProductEntry<C> = {
  /** Clé de l'URL (/extensions/<slug>, /assets/<slug>), propre au site. */
  slug: string;
  /** Bundle ID = `bundle_id` du produit Paddle : clé de jointure avec DataAPI. */
  bundleId: string;
  /** Nom commercial (non traduit). */
  name: string;
  /** Ordre d'affichage (croissant). */
  order: number;
  /** Mis en avant sur l'accueil. */
  featured?: boolean;
  requirements: Requirements;
  /**
   * Médias, résolus par `mediaHref` : chemin relatif = bucket R2 des médias (NEXT_PUBLIC_MEDIA_URL),
   * "/…" = fichier dans /public. Placeholders tant qu'ils sont absents.
   */
  media?: {
    /** Vidéo du hero (MP4 H.264 sans piste audio, faststart), ex. "depth_studio_hero.mp4". */
    heroVideo?: string;
    /** Première image de la vidéo du hero (webp 1920×1080), ex. "/media/extensions/<slug>/hero-poster.webp". */
    poster?: string;
    /** Section « intégration » : vidéos animées du hero de l'accueil (hero-reel.ts) à la place de l'interface FCP stylisée. */
    integrationReel?: boolean;
  };
  content: Localized<C>;
};

/* ---------------- Extensions ---------------- */

/**
 * Visuel 16:9 d'une fonctionnalité, résolu par `mediaHref` (chemin relatif = bucket R2 des médias,
 * "/…" = /public). Vidéo si `src` finit par .mp4 / .webm (boucle muette sans contrôles), sinon image.
 * Dans le contenu traduit pour permettre des captures et un texte alternatif propres à chaque langue.
 */
export type FeatureMedia = {
  src: string;
  /** Première image de la vidéo, dans /public. */
  poster?: string;
  /** Texte alternatif d'une image (les vidéos sont décoratives). */
  alt?: string;
};

export type ProductContent = {
  /** Phrase d'accroche des cartes, ex. « Rough cut in minutes, not hours. » */
  tagline: string;
  /** Titre du hero de la page produit. */
  heroTitle: string;
  /** Description courte (cartes, hero). */
  summary: string;
  /** Bénéfice principal (section 2 de la page produit). */
  benefit?: {
    title: string;
    text: string;
    before?: { value: string; label: string };
    after?: { value: string; label: string };
    /** Vidéo YouTube (identifiant, ex. "dQw4w9WgXcQ") à la place de la comparaison avant / après. */
    youtube?: string;
  };
  /** Cas d'usage (section 3), 2 à 4. */
  useCases?: { title: string; text: string; icon?: IconName }[];
  /** Fonctionnalités principales (section 4), 3 à 6. Placeholder tant que `media` est absent. */
  features: { eyebrow: string; title: string; text: string; media?: FeatureMedia }[];
  /** Intégration Final Cut Pro (section 5). */
  integration?: { title: string; text: string; steps: { title: string; text: string }[] };
  /** Démonstration détaillée (section 6) : galerie de captures / vidéos. */
  demo?: { title?: string };
  faq: { question: string; answer: string }[];
  /** Phrase de rappel du CTA final. */
  closing?: { title: string; text: string };
  seo: { title: string; description: string };
};

/** Contenu TS d'une extension. */
export type PluginEntry = ProductEntry<ProductContent> & {
  /** Couleur propre au produit. */
  accent: string;
  /** Langues de l'interface du plugin. */
  languages: string[];
  /**
   * Icône d'application fournie, toujours à `/media/extensions/<slug>/app-icon.webp`
   * (webp carré 1024×1024, coins transparents) : voir `extensionIconSrc`. Sinon, icône provisoire teintée.
   */
  icon?: boolean;
  /**
   * Bannière importée depuis `public/media/extensions/<slug>/banner.jpg` (16:9, 3840×2160) :
   * l'import donne une URL avec empreinte du contenu, donc remplacer le fichier invalide le cache.
   * Affichée atténuée sous le dégradé de la carte produit.
   */
  banner?: StaticImageData;
};

/** Extension affichée : contenu TS + produit DataAPI. */
export type Plugin = PluginEntry & Commercial;

/* ---------------- Assets ---------------- */

/** Catégorie affichée et filtrable dans le catalogue. */
export type AssetType = "title" | "transition" | "effect" | "lut";

/** Unité utilisée pour compter les éléments d'un pack (« 72 transitions », « 15 LUT »…). */
export type AssetUnit = "title" | "transition" | "effect" | "lut" | "overlay";

/** Méthode d'installation, qui détermine les étapes affichées sur la page. */
export type AssetInstall =
  /**
   * Pack FCPX Studio avec programme « Installer » ; `browser` = navigateur FCP où il apparaît,
   * `category` = nom de sa catégorie dans ce navigateur (nom de l'asset par défaut).
   */
  | { kind: "installer"; browser: "title" | "transition" | "effect"; category?: string }
  /** Fichiers .cube avec installeurs Mac et Windows. */
  | { kind: "lut" }
  /** Dossier à copier dans Movies › Motion Templates › Effects. */
  | { kind: "motion-effects" }
  /** Images .png à copier dans les Custom Overlays de ProApps. */
  | { kind: "custom-overlay" };

export type AssetContent = {
  summary: string;
  /** Description des effets sonores fournis (si `sounds`). */
  sounds?: string;
  seo: { title: string; description: string };
};

/** Vignette d'un élément du pack (image 16:9 dans /public). */
export type AssetPreview = { name: string; src: string };

/**
 * Élément du pack : soit une catégorie (`count` éléments, dont les premières vignettes
 * dans `previews`), soit un élément seul avec sa vignette éventuelle (`preview`).
 */
export type AssetItem = { name: string; count?: number; previews?: AssetPreview[]; preview?: string };

/** Contenu TS d'un asset. */
export type AssetEntry = ProductEntry<AssetContent> & {
  /** Catégorie du catalogue d'assets (≠ `type` de DataAPI). */
  type: AssetType;
  unit: AssetUnit;
  /** Nombre total d'éléments dans le pack. */
  itemCount: number;
  /** Contenu du pack, par catégorie ou élément par élément. */
  items: AssetItem[];
  /** Nombre d'effets sonores inclus (section dédiée sur la page). */
  sounds?: number;
  resolutions: string[];
  install: AssetInstall;
  /** Aperçu animé provisoire, pour les assets sans `cover`. */
  placeholder?: { kind: "title" | "transition" | "effect" | "lower"; lines?: string[]; background?: string };
  /** Visuel définitif (16:10) dans /public, prioritaire sur le placeholder. */
  cover?: StaticImageData;
};

/** Asset affiché : contenu TS + produit DataAPI. */
export type Asset = AssetEntry & Commercial;
