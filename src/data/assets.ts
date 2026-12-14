import type { AssetEntry, AssetItem } from "./types";
import { assetItems } from "./asset-items";

// Couvertures importées : URL avec empreinte du contenu (cache invalidé à chaque remplacement).
import coverLightLeaks from "../../public/media/assets/light-leaks/cover.webp";
import coverSplitScreen from "../../public/media/assets/split-screen/cover.webp";
import coverMessages from "../../public/media/assets/messages/cover.webp";
import coverElementsLuts from "../../public/media/assets/elements-luts/cover.webp";
import coverLowerThirds from "../../public/media/assets/lower-thirds/cover.webp";
import coverSmoothMotion from "../../public/media/assets/smooth-motion/cover.webp";
import cover3dTransform from "../../public/media/assets/3d-transform/cover.webp";
import coverDataflow from "../../public/media/assets/dataflow/cover.webp";
import coverMotionBlur from "../../public/media/assets/motion-blur/cover.webp";

/**
 * Assets gratuits FCPX Studio : chacun est un produit Paddle (prix à 0) de type "asset".
 * Version, fichier et taille viennent de DataAPI. Contenu des packs relevé dans les .zip.
 * Ajouter un asset : ajouter une entrée à ce tableau (`bundleId` = custom_data du produit Paddle).
 * Vignettes du contenu : voir asset-items.ts.
 */

/** Valeurs communes à tous les packs. TODO : confirmer les résolutions par pack. */
const common = { resolutions: ["4K", "1080p"], requirements: { fcp: "10.6", macos: "12" } };

/** Nombre total d'éléments : somme des catégories, ou un par élément seul. */
const total = (items: AssetItem[]) => items.reduce((n, item) => n + (item.count ?? 1), 0);

export const assets: AssetEntry[] = [
  {
    slug: "light-leaks",
    name: "Light Leaks",
    bundleId: "com.fcpxstudio.asset.LightLeaks",
    type: "transition",
    unit: "transition",
    order: 1,
    featured: true,
    itemCount: total(assetItems["light-leaks"]),
    items: assetItems["light-leaks"],
    sounds: 31,
    install: { kind: "installer", browser: "transition", category: "FCPX Light Leaks Studio" },
    ...common,
    cover: coverLightLeaks,
    content: {
      en: {
        summary: "Organic light leaks shot on film, for warm, cinematic transitions between your shots.",
        sounds: "Film burns, digital burns, strip burns and projector sounds to sync with your transitions for a truly analog feel.",
        seo: { title: "Light Leaks — Free light leak transitions for Final Cut Pro", description: "72 organic light leak transitions shot on film: 16mm, Super 8, Classic and lens artefacts. Free for Final Cut Pro." },
      },
      fr: {
        summary: "Des fuites de lumière organiques, filmées en argentique, pour des transitions chaleureuses et cinématographiques entre vos plans.",
        sounds: "Brûlures de pellicule, brûlures numériques, défilements et bruits de projecteur, à caler sur vos transitions pour un rendu vraiment argentique.",
        seo: { title: "Light Leaks — Transitions light leaks gratuites pour Final Cut Pro", description: "72 transitions light leaks filmées en argentique : 16mm, Super 8, Classic et artefacts d’objectif. Gratuites pour Final Cut Pro." },
      },
    },
  },
  {
    slug: "split-screen",
    name: "Split Screen",
    bundleId: "com.fcpxstudio.asset.SplitScreen",
    type: "title",
    unit: "title",
    order: 2,
    itemCount: total(assetItems["split-screen"]),
    items: assetItems["split-screen"],
    install: { kind: "installer", browser: "title", category: "FCPX Split Screen Studio" },
    ...common,
    cover: coverSplitScreen,
    content: {
      en: {
        summary: "Stack split-screen titles and combine them freely to build any layout, with smooth animated splits.",
        seo: { title: "Split Screen — Free split-screen titles for Final Cut Pro", description: "21 split-screen titles to combine freely: presets, slide, vintage, simple and tilted splits. Free for Final Cut Pro." },
      },
      fr: {
        summary: "Superposez des titres en écran partagé et combinez-les librement pour créer toutes vos mises en page, avec des animations fluides.",
        seo: { title: "Split Screen — Titres écran partagé gratuits pour Final Cut Pro", description: "21 titres en écran partagé à combiner librement : presets, slide, vintage, simples et inclinés. Gratuits pour Final Cut Pro." },
      },
    },
  },
  {
    slug: "messages",
    name: "Messages",
    bundleId: "com.fcpxstudio.asset.Messages",
    type: "title",
    unit: "title",
    order: 3,
    featured: true,
    itemCount: total(assetItems["messages"]),
    items: assetItems["messages"],
    sounds: 38,
    install: { kind: "installer", browser: "title", category: "FCPX Message Studio" },
    ...common,
    cover: coverMessages,
    content: {
      en: {
        summary: "Animated, customizable chat conversations right in Final Cut Pro, for vlogs, tutorials and storytelling.",
        sounds: "Notifications, vibrations, sent and received messages, keyboard typing and voice notes to bring your conversations to life.",
        seo: { title: "Messages — Free animated chat titles for Final Cut Pro", description: "44 animated messaging titles in iOS, WhatsApp and Android styles: messages, media, voice notes, typing and notifications." },
      },
      fr: {
        summary: "Des conversations de messagerie animées et personnalisables, directement dans Final Cut Pro, pour vos vlogs, tutoriels et récits.",
        sounds: "Notifications, vibrations, messages envoyés et reçus, frappe au clavier et messages vocaux pour donner vie à vos conversations.",
        seo: { title: "Messages — Titres de messagerie animés gratuits pour Final Cut Pro", description: "44 titres de messagerie animés aux styles iOS, WhatsApp et Android : messages, médias, vocaux, saisie et notifications." },
      },
    },
  },
  {
    slug: "lower-thirds",
    name: "Lower Thirds",
    bundleId: "com.fcpxstudio.asset.LowerThirds",
    type: "title",
    unit: "title",
    order: 4,
    featured: true,
    itemCount: total(assetItems["lower-thirds"]),
    items: assetItems["lower-thirds"],
    install: { kind: "installer", browser: "title", category: "Lower Thirds Pro" },
    ...common,
    cover: coverLowerThirds,
    content: {
      en: {
        summary: "Elegant, modular lower thirds to introduce names, roles and captions with a professional finish.",
        seo: { title: "Lower Thirds — Free lower thirds for Final Cut Pro", description: "25 elegant lower thirds, left, right or with your logo, with 11 animation styles. Free for Final Cut Pro." },
      },
      fr: {
        summary: "Des incrustations basses élégantes et modulables pour présenter noms, fonctions et légendes avec un rendu professionnel.",
        seo: { title: "Lower Thirds — Incrustations basses gratuites pour Final Cut Pro", description: "25 incrustations basses élégantes, à gauche, à droite ou avec votre logo, en 11 styles d’animation. Gratuites pour Final Cut Pro." },
      },
    },
  },
  {
    slug: "elements-luts",
    name: "Elements LUTs",
    bundleId: "com.fcpxstudio.asset.ElementsLUTs",
    type: "lut",
    unit: "lut",
    order: 5,
    featured: true,
    itemCount: 15,
    // Rendu de chaque LUT : public/media/assets/elements-luts/items/<nom-en-kebab>.webp
    items: ["Classic", "Spring", "Earth", "Autumn", "Diamond", "Emerald", "Cold Wind", "Eclipse", "Polar", "Glacier", "Wood", "Redwood", "Sandstorm", "Sunrise", "Shadows"].map((name) => ({
      name,
      preview: `/media/assets/elements-luts/items/${name.toLowerCase().replace(/ /g, "-")}.webp`,
    })),
    install: { kind: "lut" },
    ...common,
    cover: coverElementsLuts,
    content: {
      en: {
        summary: "Professional LUTs inspired by natural elements — water, fire, earth and air — to elevate your color grades.",
        seo: { title: "Elements LUTs — 15 free LUTs", description: "15 professional .cube LUTs inspired by natural elements, with Mac and Windows installers. Free." },
      },
      fr: {
        summary: "Des LUT professionnelles inspirées des éléments naturels — eau, feu, terre et air — pour sublimer vos étalonnages.",
        seo: { title: "Elements LUTs — 15 LUT gratuites", description: "15 LUT professionnelles au format .cube inspirées des éléments naturels, avec installeurs Mac et Windows. Gratuites." },
      },
    },
  },
  {
    slug: "smooth-motion",
    name: "Smooth Motion",
    bundleId: "com.fcpxstudio.asset.SmoothMotion",
    type: "title",
    unit: "title",
    order: 6,
    itemCount: total(assetItems["smooth-motion"]),
    items: assetItems["smooth-motion"],
    sounds: 15,
    install: { kind: "installer", browser: "title", category: "FCPX Smooth Motion Studio" },
    ...common,
    cover: coverSmoothMotion,
    content: {
      en: {
        summary: "Smooth out your camera moves in a few clicks, for fluid shots that feel like they were filmed on a gimbal.",
        sounds: "Swishes, whooshes and clicks to punctuate your camera moves.",
        seo: { title: "Smooth Motion — Free camera motion for Final Cut Pro", description: "Smooth move, zoom and traveling camera motions for Final Cut Pro. Free." },
      },
      fr: {
        summary: "Lissez vos mouvements de caméra en quelques clics, pour des plans fluides dignes d’un stabilisateur.",
        sounds: "Swishs, whooshs et clics pour ponctuer vos mouvements de caméra.",
        seo: { title: "Smooth Motion — Mouvements de caméra gratuits pour Final Cut Pro", description: "Des mouvements de caméra fluides — déplacement, zoom et travelling — pour Final Cut Pro. Gratuit." },
      },
    },
  },
  {
    slug: "3d-transform",
    name: "3D Transform",
    bundleId: "com.fcpxstudio.asset.3DTransform",
    type: "effect",
    unit: "effect",
    order: 7,
    itemCount: total(assetItems["3d-transform"]),
    items: assetItems["3d-transform"],
    install: { kind: "motion-effects" },
    ...common,
    cover: cover3dTransform,
    content: {
      en: {
        summary: "An effect to position and animate your shots in true 3D space, right from the Final Cut Pro Inspector.",
        seo: { title: "3D Transform — Free 3D effect for Final Cut Pro", description: "Position and animate clips in 3D space from the Final Cut Pro Inspector. Free." },
      },
      fr: {
        summary: "Un effet pour positionner et animer vos plans dans un véritable espace 3D, directement depuis l’Inspecteur de Final Cut Pro.",
        seo: { title: "3D Transform — Effet 3D gratuit pour Final Cut Pro", description: "Positionnez et animez vos plans dans l’espace 3D depuis l’Inspecteur de Final Cut Pro. Gratuit." },
      },
    },
  },
  {
    slug: "dataflow",
    name: "Dataflow",
    bundleId: "com.fcpxstudio.asset.Dataflow",
    type: "effect",
    unit: "effect",
    order: 8,
    itemCount: total(assetItems["dataflow"]),
    items: assetItems["dataflow"],
    install: { kind: "motion-effects" },
    ...common,
    cover: coverDataflow,
    content: {
      en: {
        summary: "An effect to display animated data — counters, gauges and charts — directly in your edit.",
        seo: { title: "Dataflow — Free animated data effect for Final Cut Pro", description: "Animated counters, gauges and charts in Final Cut Pro. Free." },
      },
      fr: {
        summary: "Un effet pour afficher des données animées — compteurs, jauges et graphiques — directement dans votre montage.",
        seo: { title: "Dataflow — Effet de données animées gratuit pour Final Cut Pro", description: "Compteurs, jauges et graphiques animés dans Final Cut Pro. Gratuit." },
      },
    },
  },
  {
    slug: "motion-blur",
    name: "Motion Blur",
    bundleId: "com.fcpxstudio.asset.MotionBlur",
    type: "effect",
    unit: "effect",
    order: 9,
    itemCount: total(assetItems["motion-blur"]),
    items: assetItems["motion-blur"],
    install: { kind: "motion-effects" },
    ...common,
    cover: coverMotionBlur,
    content: {
      en: {
        summary: "An effect that adds realistic motion blur to your shots, for smoother, more cinematic movement.",
        seo: { title: "Motion Blur — Free motion blur effect for Final Cut Pro", description: "Six motion blur strengths for realistic, cinematic movement in Final Cut Pro. Free." },
      },
      fr: {
        summary: "Un effet qui ajoute un flou de mouvement réaliste à vos plans, pour un rendu plus fluide et cinématographique.",
        seo: { title: "Motion Blur — Flou de mouvement gratuit pour Final Cut Pro", description: "Six intensités de flou de mouvement pour un rendu réaliste et cinématographique dans Final Cut Pro. Gratuit." },
      },
    },
  },
];
