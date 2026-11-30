# Structure et design — FCPX Studio

Livrable de l'étape 4 du [plan](plan.md), basé sur le [guide UI](ui.md) et la [structure BDD](db_structure.md).
**Statut : proposition à valider** avant implémentation des pages définitives.

---

## 1. Arborescence

Toutes les pages sont préfixées par la langue (`/fr`, `/en`). Les segments d'URL restent identiques dans les deux langues (plus simple à maintenir ; la traduction des slugs pourra être ajoutée plus tard avec `pathnames` de next-intl).

```txt
/[locale]                               Accueil (marque)
/[locale]/extensions                    Toutes les extensions (présentation éditoriale)
/[locale]/extensions/[slug]             Page produit immersive
/[locale]/extensions/[slug]/merci       Confirmation d'achat + téléchargement  (noindex)
/[locale]/assets                        Assets gratuits (templates Motion : titres, transitions, effets)
/[locale]/assets/[slug]                 Page asset simplifiée + téléchargement direct
/[locale]/support                       Installation, activation, téléchargements, FAQ générale
/[locale]/contact                       Formulaire / e-mail de contact
/[locale]/legal/terms                   Conditions générales de vente
/[locale]/legal/privacy                 Politique de confidentialité
/[locale]/legal/refunds                 Politique de remboursement
/[locale]/legal/notice                  Mentions légales
```

Pas de route de téléchargement : les boutons pointent directement vers le fichier sur R2 (voir Téléchargement).

### Deux familles de produits

| | Extensions | Assets |
|---|---|---|
| Nature | Plugins FxPlug complexes | Templates Motion simples (packs de titres, transitions, effets) |
| Prix | Payant (Paddle) | Gratuit |
| Licence | Authenticator | Aucune |
| Place dans le site | Produit principal, mis en avant | Secondaire : une section dédiée, sans concurrencer les extensions |
| Page | Immersive (9 sections) | Simple (5 sections) |

> Paddle exige, pour approuver le domaine, que le site affiche les prix, les CGV, la politique de confidentialité et la politique de remboursement. Ces pages font donc partie du MVP.

Pas de compte client, pas de panier : un achat = un produit = un checkout Paddle.

---

## 2. Navigation et footer

### Header (fixe, translucide, 48 px desktop / 44 px mobile)

```txt
┌───────────────────────────────────────────────────────────────────┐
│ [logo]          Home   Extensions   Assets   Contact         EN ▾ │
└───────────────────────────────────────────────────────────────────┘
```

- Toujours sombre (`rgb(8 8 10 / 0.92)` + `backdrop-blur`), y compris au-dessus des sections claires.
- Logo : `public/brand/fcpxstudio-logo-white-400.png` (lettrage blanc), 22 px de haut. La version au lettrage noir sert sur fond clair (footer).
- 4 liens au maximum, aucun bouton « Acheter » global (l'achat se fait toujours depuis un produit).
- Sélecteur de langue : conserve la page courante (`/fr/extensions/x` ↔ `/en/extensions/x`).
- Mobile : logo + bouton menu → panneau plein écran avec les liens en grand.

### Sous-navigation produit (pages produit uniquement)

Barre collante sous le header, comme sur apple.com :

```txt
│ NomDuPlugin            Aperçu  Fonctionnalités  Specs  FAQ              [Acheter] │
```

Pas de prix dans la sous-navigation : il figure dans le hero et dans le CTA final.

Elle garde le bouton d'achat visible pendant tout le scroll sans popup intrusive.

### Footer

```txt
┌───────────────────────────────────────────────────────────────────┐
│ [logo]                                                            │
│ Extensions      Assets gratuits  Support             Société      │
│ (liste courte)  Titres           Installation        Contact      │
│                 Transitions      Activer une licence Mentions lég.│
│                 Effets           Téléchargements     CGV · Confid.│
│                 Tous les assets  FAQ                 Rembourst.   │
│───────────────────────────────────────────────────────────────────│
│ © 2026 FCPX Studio. Tous droits réservés.   Paiement sécurisé par │
│ Final Cut Pro et macOS sont des marques d'Apple Inc.   Paddle  FR▾│
└───────────────────────────────────────────────────────────────────┘
```

Texte en 12 px, gris secondaire, fond `bg-subtle`.

---

## 3. Structure des pages (wireframes)

### 3.1 Accueil — intention « marque », pas catalogue

```txt
1. HERO DE MARQUE                         [sombre, plein écran]
   "Montez plus vite."
   sous-titre 1 ligne
   [Découvrir les extensions]  Voir <produit phare> ›
   vidéo muette en boucle : timeline Final Cut Pro

2. PROPOSITION DE VALEUR                  [clair]
   4 blocs courts en ligne : Automatisation · Simplicité · Fiabilité · Intégration native

3. EXTENSIONS FINAL CUT PRO (1 à 3)       [clair]
   Grille symétrique : 1 carte phare pleine largeur, puis des paires de cartes de même hauteur.
   Texte centré en haut, visuel en bas. Survol : la carte se soulève, le visuel zoome
   lentement, un halo de la couleur produit apparaît, le chevron « › » glisse.

4. DÉMONSTRATION DU WORKFLOW              [sombre]
   Avant / après + 3 étapes numérotées + temps gagné

5. CONÇU POUR FINAL CUT PRO               [clair]
   Badges compatibilité, installation en 1 étape, Apple Silicon

6. ASSETS GRATUITS                        [sombre]
   Titre à gauche, lien « Voir tous les assets › » à droite.
   Grille de 4 petites cartes (aperçu 16:10, nom, type · nombre d'éléments, pastille « Free »).
   L'aperçu joue au survol (en continu sur mobile).

7. TÉMOIGNAGES                            [clair, optionnel — masqué si vide]

8. CTA FINAL                              [sombre]
```

### 3.2 Extensions — liste éditoriale

```txt
1. Hero compact (sombre)        « Final Cut Pro extensions. » + intro (achat unique, accès à vie)
2. Grille                       même grille symétrique que l'accueil, sans limite :
                                1 carte phare pleine largeur, puis des paires ;
                                une carte seule en fin de liste passe en pleine largeur (CSS)
3. Renvoi                       bandeau vers le catalogue d'assets
```

Pas de filtres, pas de tri, pas de compteur de produits. Le lien « Extensions » du header, les boutons « Découvrir les extensions » et le lien « Voir toutes les extensions » sous la section d'accueil mènent ici.

### 3.2 bis Assets — catalogue

Hero compact avec des filtres en pastilles (Tous / Titres / Transitions / Effets), une grille de 4 colonnes (2 en tablette, 1 en mobile) avec les mêmes cartes que sur l'accueil, puis un bandeau de renvoi vers les extensions. Le lien « Assets » du header et « Voir tous les assets » mènent ici.

### 3.3 Page produit — immersive (sections du guide UI)

```txt
 0. Sous-navigation collante (nom · ancres · prix · Acheter)
 1. Hero produit             nom, promesse, description courte, [Acheter — prix] « Voir la démo › »,
                             « Achat unique · Accès à vie », badges FCP/macOS, vidéo
 2. Bénéfice principal       vidéo / avant-après + gain de temps
 3. Cas d'usage              2 à 4 tuiles
 4. Fonctionnalités          3 à 6 blocs (icône discrète + capture)
 5. Intégration FCP          où il apparaît, étapes d'installation
 6. Démo détaillée           galerie de captures / vidéos
 7. Spécifications           tableau : FCP, macOS, puces, langues, licence, mises à jour, version
 8. FAQ produit              accordéon
 9. CTA final                rappel des bénéfices, prix, [Acheter]
```

Les sections 2, 3, 5 et 6 sont optionnelles par produit (rendues seulement si le contenu existe).

### 3.3 bis Page asset — simple

```txt
1. Hero (2 colonnes)       aperçu animé | type « Free · Titles », nom, description,
                           méta (nb d'éléments, résolution, poids, version),
                           [Télécharger gratuitement], badges FCP / macOS / « Sans licence »
2. Contenu du pack         grille des éléments (aperçu + nom)
3. Installation            3 étapes
4. Détails                 tableau court : FCP, résolutions, personnalisation, licence d'usage
5. Passerelle              2 cartes extensions (« Pour aller plus loin »)
```

La liste `/assets` reprend la grille de la section d'accueil, sans limite et filtrable par type (Titres / Transitions / Effets) si le nombre d'assets le justifie.

### 3.4 Confirmation `/extensions/[slug]/merci`

```txt
            ✓
   Merci pour votre achat
   Votre clé de licence vous a été envoyée par e-mail.

   ┌──────────────────────────────────────┐
   │ [icône] NomDuPlugin  v1.2.0          │
   │ macOS 13+ · Final Cut Pro 10.6+      │
   │          [ Télécharger ]             │
   └──────────────────────────────────────┘

   Prochaines étapes
   1. Ouvrez le .pkg   2. Lancez Final Cut Pro   3. Entrez votre clé
   Besoin d'aide ? → Support
```

`noindex`. La page ne vérifie rien : le téléchargement est public par choix (voir le plan).

### 3.5 Support

Sections avec ancres : Installation · Activer une licence · Transférer une licence vers un autre Mac · Télécharger à nouveau (liste des produits + bouton Télécharger) · FAQ générale · Contact.

### 3.6 Contact et pages légales

- **Contact** : adresse e-mail + lien `mailto:` (pas de formulaire ni de backend dans le MVP), délai de réponse indicatif, lien vers le support Paddle pour les factures.
- **Légal** : gabarit unique de lecture (colonne de 680 px, titres h2, date de mise à jour). Contenu en MDX par langue.

---

## 4. Parcours utilisateur

### Achat

```txt
Page produit ──[Acheter]──▶ Paddle.Checkout.open({ priceId, locale, customData: { slug } })
                                      │  overlay, la page reste derrière
                                      ▼
                         Paddle encaisse → webhook → Authenticator crée la licence
                                      │
                event "checkout.completed" (Paddle.js) ──▶ router.push(/[locale]/extensions/[slug]/merci)
                (successUrl configuré en secours)
```

- **Essai gratuit (7 jours)** : le bouton « Essayer gratuitement 7 jours » n'apparaît que dans le CTA final de la page produit, à côté de « Acheter ». Il lance exactement le même flux, avec le `priceId` du produit Paddle « trial ». Paddle appelle Authenticator, qui crée une licence d'essai : un `ProductLicense` distinct avec `life_duration` renseigné, donc un `UserLicense.expires_at` daté. Le client arrive sur la même page de confirmation avec `?trial=1`, qui adapte les textes (« Votre essai est prêt »). À vérifier en sandbox : que Paddle accepte un checkout à 0 € pour un produit à prix unique.
- Paddle.js est chargé une seule fois, côté client, uniquement là où un bouton Acheter ou Essai existe.
- Le site ne transmet que `priceId` et des données d'affichage. Aucun secret, aucun appel à Authenticator.
- La langue du checkout suit la locale du site.

### Téléchargement

```txt
[Télécharger] ─▶ NEXT_PUBLIC_DOWNLOAD_URL/<version.download_path>   (https://download.fcpxstudio.shop, Cloudflare R2)
```

Le chemin vient de la version courante du produit (catalogue DataAPI, `version.download_path`). Le lien est construit par `downloadHref()` (`src/data/commerce.ts`), sans redirection ni route serveur. La base doit être identique au `DOWNLOAD_STORAGE_BASE_URL` de PaddleSync.

### Retour d'un client existant

Support → « Télécharger à nouveau » → même lien, celui de la version courante. La clé est retrouvée dans l'e-mail de Paddle ou d'Authenticator.

---

## 5. Design system minimal

### Couleurs : direction hybride

Les tokens sont dans [src/app/globals.css](../src/app/globals.css). La classe `.surface-dark` bascule une section en sombre.

| Token        | Clair     | Sombre    | Usage                                |
|--------------|-----------|-----------|--------------------------------------|
| `bg`         | `#FFFFFF` | `#000000` | Fond de section                      |
| `bg-subtle`  | `#F5F5F7` | `#0A0A0A` | Sections alternées, footer           |
| `card`       | `#FFFFFF` | `#1C1C1E` | Cartes                               |
| `fg`         | `#1D1D1F` | `#F5F5F7` | Texte principal                      |
| `fg-muted`   | `#6E6E73` | `#A1A1A6` | Texte secondaire                     |
| `border`     | `#D2D2D7` | `#2C2C2E` | Séparateurs (rares)                  |
| `accent`     | `#0071E3` | `#2997FF` | Liens, bouton principal, focus       |

Une couleur propre à chaque produit (`product.accent`) peut être utilisée dans son hero et ses visuels, jamais dans les boutons.

### Typographie : Geist (déjà intégrée), avec repli sur la police système Apple

| Rôle            | Desktop             | Mobile  | Graisse |
|-----------------|---------------------|---------|---------|
| Display (hero)  | 80 px / 1.05        | 48 px   | 600     |
| H2 section      | 56 px / 1.07        | 36 px   | 600     |
| H3              | 32 px / 1.1         | 24 px   | 600     |
| Eyebrow         | 17 px, couleur accent ou produit | 14 px | 600 |
| Lead            | 21 px / 1.4         | 19 px   | 400     |
| Corps           | 17 px / 1.5         | 17 px   | 400     |
| Petit / légal   | 12–14 px            |         | 400     |

Approche : `tracking-tight` sur les titres, 2 lignes au maximum pour un titre, paragraphes de 3 lignes au maximum dans les zones marketing.

### Espacements et grille

- Conteneur : `max-w-[980px]` pour le texte, `max-w-[1280px]` pour les visuels, gouttière de 16 px en mobile et 24 px à partir de la tablette.
- Rythme vertical des sections : 96 px en mobile, 160 px en desktop.
- Rayons : cartes 24 px, médias 16 px, boutons en pilule.
- Ombres : aucune par défaut ; une ombre douce seulement au survol des cartes.

### Boutons

| Variante      | Style                                                    | Usage                     |
|---------------|----------------------------------------------------------|---------------------------|
| `primary`     | pilule, fond `accent`, texte blanc, 17 px, `px-6 py-3`   | Acheter, Télécharger      |
| `secondary`   | pilule, bordure `accent`, texte `accent`                 | Action secondaire         |
| `link`        | texte `accent` + chevron `›`, soulignement au survol     | « En savoir plus ›»       |
| `small`       | pilule 14 px, `px-4 py-1.5`                              | Sous-navigation produit   |

Focus visible : anneau `accent` de 2 px décalé de 2 px. États désactivé et chargement prévus pour le bouton Paddle.

### Mouvement

Apparition au scroll (opacité + translation de 16 px, 600 ms, `ease-out`, une seule fois), survol des cartes (échelle 1.01), vidéos `autoplay muted loop playsinline` chargées en différé hors écran. Tout est désactivé avec `prefers-reduced-motion`.

### Responsive

| Point d'arrêt | Largeur  | Comportement clé                                        |
|---------------|----------|---------------------------------------------------------|
| mobile        | < 734 px | 1 colonne, menu plein écran, sous-nav : nom + Acheter   |
| tablette      | 734–1068 | 2 colonnes pour les blocs de fonctionnalités            |
| desktop       | > 1068   | Mise en page complète, cartes produit en alternance     |

(Ces points d'arrêt reprennent ceux d'Apple ; ils seront déclarés comme breakpoints Tailwind `sm`/`lg`.)

---

## 6. Composants réutilisables

Implémentés aux étapes 6 et 8 (✅) et prévus pour les étapes suivantes (⏳) :

```txt
src/components/
  layout/     ✅ Header, NavLinks*, MobileMenu*, LocaleSwitcher*, Footer, Section, ProductSubnav
  ui/         ✅ Button, TextLink / ChevronLabel, Badge / BadgeList / TagFree, Icon,
                 AppIcon / CheckBadge, MediaPlaceholder, Reveal*, SearchParamSwitch*
  marketing/  ✅ Hero, SectionHeading, FinalCta, Steps, Faq, SpecsTable, Crosslink,
                 ValueProps, Tiles, FeatureBlock, FcpMockup, BeforeAfter*
  product/    ✅ ProductCard + ProductGrid, ProductCards (branché au catalogue), GlassLink*
  asset/      ✅ AssetCard + AssetGrid, AssetCards, AssetFilters* / FilteredAssetGrid*,
                 AssetDownloadButton (isolé pour un futur formulaire e-mail)
  commerce/   ✅ DownloadPanel, BuyButton* (inactif tant que Paddle n'est pas branché)
              ⏳ PaddleProvider*, ouverture du checkout (étapes 9-10)
src/lib/cx.ts utilitaire de classes
```

`*` = composant client. Tout le reste est rendu côté serveur.

Conventions :
- **Tokens** dans [src/app/globals.css](../src/app/globals.css) : couleurs exposées à Tailwind (`bg-bg`, `text-fg-muted`, `bg-accent`, `text-product`…), points d'arrêt `sm` = 734 px et `lg` = 1068 px, utilitaires `type-display`, `type-h2`, `type-h3`, `type-eyebrow`, `type-lead`, `wrap`, `wrap-wide`, `section-y`.
- **Surfaces** : `.surface-dark` / `.surface-subtle` (ou `<Section tone="dark|subtle">`).
- **Couleur produit** : variable `--product-accent` posée sur la carte ou la section.
- **Effets complexes** (carte « verre », aperçus d'assets, apparition au scroll) en CSS dans `globals.css`, pas en classes Tailwind.
- **Liens** : toujours `Link` de `@/i18n/navigation` (préfixe de langue automatique).
shadcn/ui n'est **pas** nécessaire : les rares composants interactifs (accordéon, menu) se font avec `<details>` ou quelques lignes de code, ce qui évite une dépendance et un style « générique ».

---

## 7. Données produit

Les données sont locales, dans le dépôt, sans modification de la BDD. Implémenté à l'étape 7 :

```txt
src/config/site.ts               nom, adresse de contact (TODO), URL du site
src/data/types.ts                types Product, Asset, Localized<T>, PaddleByEnvironment…
src/data/products/<slug>.ts      une extension par fichier : données techniques + contenu FR/EN
src/data/products/index.ts       liste des extensions
src/data/assets.ts               assets gratuits (données + contenu FR/EN)
src/data/asset-items.ts          contenu des packs par catégorie + vignettes (généré depuis les templates)
src/data/catalog.ts              accès : getProducts, getFeaturedProducts, getProduct,
                                 getAssets(type?), getFeaturedAssets, getAsset,
                                 localized(item, locale), paddleIds(ids), priceFormat(price)
```

Choix : du TypeScript typé plutôt que du MDX, car une page produit est faite de blocs structurés (fonctionnalités, FAQ, specs). Le typage signale tout champ manquant. Les identifiants Paddle sont déclarés par environnement (`sandbox` / `production`), car ils diffèrent entre les deux. `paddleIds()` choisit selon `NEXT_PUBLIC_PADDLE_ENVIRONMENT`.

Les **assets sont réels** : 9 anciens produits FCPX Studio (sans Depth Transitions, pFixer ni Social Safe pour l'instant), couverture `public/media/assets/<slug>/cover.webp` et vignettes du contenu dans `public/media/assets/<slug>/items/` (8 premières par catégorie, la dernière avec « +X »), effets sonores fournis dans `sounds`, fichiers .zip hébergés sur `https://fcpxstudio.marinnagy.com/resources/products/` (= `DOWNLOAD_STORAGE_BASE_URL` pour ces fichiers). Catégories : titres, transitions, effets, LUT ; l'installation affichée dépend de `install.kind` (installeur, LUT, dossier Motion, Custom Overlays). Les **extensions restent fictives** (6, dont Trim Assist complète comme modèle) ; les valeurs à renseigner sont marquées `TODO`. Icône d'application d'une extension : toujours `public/media/extensions/<slug>/app-icon.webp` (carré 1024×1024, coins transparents), activée par `icon: true` dans son fichier de `src/data/products/` ; sinon icône provisoire teintée par `accent`.

Format d'origine envisagé, conservé pour référence :

```ts
{
  slug: "mon-plugin",
  fxplugId: "…",              // = Product.id en BDD
  paddleProductId: "pro_…",   // = ProductLicense.id en BDD
  paddlePriceId: "pri_…",     // absent de la BDD, nécessaire au checkout
  trial: {                    // optionnel : bouton « Essai gratuit » si présent
    paddleProductId: "pro_…", // = second ProductLicense en BDD (life_duration non nul)
    paddlePriceId: "pri_…",
  },
  price: { amount: 49, currency: "EUR" },   // prix affiché ; Paddle reste la source de vérité
  version: "1.2.0",
  downloadFile: "mon-plugin/MonPlugin-1.2.0.pkg",
  requirements: { fcp: "10.6", macos: "13.0", appleSilicon: true, intel: true },
  featured: true,
  accent: "#FF6B3D",
}
```

**Pourquoi ne pas lire la BDD au MVP :** `ProductPageDisplay` ne contient ni slug, ni traductions, ni prix Paddle (`pri_…`), ni chemin de fichier. La lire n'apporterait que `name`, `description`, `icon` et la version, au prix d'une connexion PostgreSQL depuis le site. Les identifiants `fxplugId` et `paddleProductId` sont conservés pour permettre plus tard une synchronisation, par exemple pour afficher la version courante depuis `ProductVersion`.

---

## 8. Décisions

| # | Sujet | Décision |
|---|-------|----------|
| 1 | Langue par défaut | ✅ `en` (le navigateur détermine la redirection depuis `/`) |
| 2 | Slugs d'URL non traduits | ✅ Validé |
| 3 | Confirmation par produit (`/extensions/[slug]/merci`) | ✅ Validé |
| 4 | Contact : e-mail seul ou formulaire | ✅ E-mail seul (lien `mailto:`), adresse dans `src/config/site.ts` |
| 5 | Nom | ✅ « FCPX Studio », avec la mention de marque Apple dans le footer |
| 6 | Contenus produit | ⏳ Pas encore disponibles : la maquette utilise des produits fictifs |
| 7 | Assets gratuits : téléchargement direct ou contre une adresse e-mail | ⏳ Pas encore décidé. Par défaut : téléchargement direct ; le bouton est isolé pour pouvoir ajouter un formulaire e-mail sans toucher au reste |

Maquette HTML/CSS de travail : [design/](../design/).
