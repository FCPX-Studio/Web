import type { PluginEntry } from "../types";
// Import : URL avec empreinte du contenu (cache invalidé à chaque remplacement).
import banner from "../../../public/media/extensions/depth-studio/banner.jpg";

/** TODO : vérifier `requirements` et `languages`, ajouter les captures. */
export const depthStudio: PluginEntry = {
  slug: "depth-studio",
  name: "Depth Studio",
  bundleId: "com.fcpxstudio.DepthStudio",
  accent: "#30d158",
  order: 8,
  featured: true,
  icon: true,
  banner,
  requirements: { fcp: "12.0", macos: "26", appleSilicon: true, intel: true, memoryGb: 16 },
  media: {
    heroVideo: "Depth Studio/depth_studio_hero.mp4",
    poster: "/media/extensions/depth-studio/hero-poster.webp",
    integrationReel: true,
  },
  languages: ["English", "Français"],
  content: {
    en: {
      tagline: "Your footage has a third dimension.",
      heroTitle: "Edit in depth.",
      summary: "Computes the depth map of any clip, then uses it to mask, blur, move and grade your footage in 3D, right inside Final Cut Pro.",
      benefit: {
        title: "No rotoscoping. No depth camera.",
        text: "Depth Studio reads the depth of any regular video, so separating a subject from its background becomes second nature.",
        youtube: "jNQXAC9IVRw", // TODO : vidéo d'exemple (« Me at the zoo »), à remplacer par la vraie démo
      },
      useCases: [
        { icon: "layers", title: "Subject and background", text: "Isolate the foreground or the background to treat each one separately." },
        { icon: "play", title: "Motion on still shots", text: "Move the camera inside a photo or a static shot for a parallax effect." },
        { icon: "sparkle", title: "Color grading", text: "Grade near and far differently: a warmer subject, a cooler background." },
      ],
      features: [
        {
          eyebrow: "Depth map",
          title: "Every pixel knows its distance.",
          text: "Computes the depth map of a clip, frame by frame, with no special camera.",
          media: { src: "/media/extensions/depth-studio/depthmap.webp", alt: "Depth map of a group of people: the closer an area, the brighter it is." },
        },
        {
          eyebrow: "Depth masks",
          title: "Foreground or background, in one click.",
          text: "Mask your subject or its surroundings by distance, and refine the boundary.",
          media: { src: "Depth Studio/depth_studio_masking.mp4", poster: "/media/extensions/depth-studio/masking-poster.webp" },
        },
        {
          eyebrow: "3D displacement",
          title: "Move inside the image.",
          text: "Displace a photo or a video in its 3D space to bring motion to a static shot.",
          media: { src: "Depth Studio/depth_studio_paralax.mp4", poster: "/media/extensions/depth-studio/parallax-poster.webp" },
        },
        {
          eyebrow: "Depth grading",
          title: "Color with distance.",
          text: "Create emission maps to grade your footage in depth, or to simulate light sources.",
          media: { src: "Depth Studio/depth_studio_grade.mp4", poster: "/media/extensions/depth-studio/grade-poster.webp" },
        },
        {
          eyebrow: "Depth transitions",
          title: "Transitions that follow the scene.",
          text: "Create unique transitions between your clips.",
          media: { src: "Depth Studio/depth_studio_transitions.mp4", poster: "/media/extensions/depth-studio/transitions-poster.webp" },
        },
        {
          eyebrow: "Depth of field",
          title: "Real lens blur, after the shoot.",
          text: "Add a realistic depth of field blur and choose the focus point.",
          media: { src: "Depth Studio/depth_studio_depth_of_field.mp4", poster: "/media/extensions/depth-studio/depth-of-field-poster.webp" },
        },
      ],
      integration: {
        title: "Right inside Final Cut Pro.",
        text: "Depth Studio's effects and transitions appear in Final Cut Pro's browsers like any built-in effect. No separate app, no round-trip.",
        steps: [
          { title: "Compute depth", text: "Apply the Depth Map effect to compute the depth of your clip." },
          { title: "Tweak the map", text: "Soften or shrink the map, or build your own Tuner Maps." },
          { title: "Add effects", text: "Combine depth effects to get exactly the look you want." },
        ],
      },
      // demo: {}, // Section « See it on a real project » masquée pour l'instant : décommenter pour la réafficher.
      faq: [
        { question: "How do I install Depth Studio?", answer: "Download Depth Studio, run the installer, then open Final Cut Pro: the effects are ready for your first project." },
        { question: "Is my Mac powerful enough to run Depth Studio?", answer: "Depth Studio is optimized for Apple silicon and runs on any Mac with an M-series chip. For a smooth experience, we recommend 16 GB of unified memory." },
        { question: "I use Final Cut Pro on two Macs. Do I need two licenses?", answer: "No. A single license can be activated on two Macs, so you can edit on your desktop and your laptop." },
        { question: "Can I use Depth Studio for client work?", answer: "Yes. You can use Depth Studio for personal and commercial projects, including client work, with no extra fees or royalties." },
      ],
      closing: { title: "Your footage has a third dimension.", text: "Depth maps, masks, depth of field, 3D motion, grading and transitions." },
      seo: { title: "Depth Studio — Depth maps and depth effects in Final Cut Pro", description: "Compute the depth map of any clip to mask, blur, move and grade it in 3D, with depth transitions, directly in Final Cut Pro." },
    },
    fr: {
      tagline: "Vos images ont une troisième dimension.",
      heroTitle: "Montez en profondeur.",
      summary: "Calcule la carte de profondeur de n'importe quel plan, puis l'utilise pour masquer, flouter, déplacer et étalonner vos images en 3D, directement dans Final Cut Pro.",
      benefit: {
        title: "Sans rotoscopie. Sans caméra de profondeur.",
        text: "Depth Studio lit la profondeur de n'importe quelle vidéo classique : séparer un sujet de son arrière-plan devient un geste naturel.",
        youtube: "jNQXAC9IVRw", // TODO : vidéo d'exemple (« Me at the zoo »), à remplacer par la vraie démo
      },
      useCases: [
        { icon: "layers", title: "Sujet et arrière-plan", text: "Isolez le premier plan ou l'arrière-plan pour traiter chacun séparément." },
        { icon: "play", title: "Du mouvement sur un plan fixe", text: "Déplacez la caméra dans une photo ou un plan fixe pour un effet de parallaxe." },
        { icon: "sparkle", title: "Étalonnage", text: "Étalonnez différemment le proche et le lointain : un sujet plus chaud, un fond plus froid." },
      ],
      features: [
        {
          eyebrow: "Carte de profondeur",
          title: "Chaque pixel connaît sa distance.",
          text: "Calcule la carte de profondeur d'un plan, image par image, sans caméra spéciale.",
          media: { src: "/media/extensions/depth-studio/depthmap.webp", alt: "Carte de profondeur d'un groupe de personnes : plus une zone est proche, plus elle est claire." },
        },
        {
          eyebrow: "Masques de profondeur",
          title: "Premier plan ou arrière-plan, en un clic.",
          text: "Masquez votre sujet ou son environnement selon la distance, et affinez la limite.",
          media: { src: "Depth Studio/depth_studio_masking.mp4", poster: "/media/extensions/depth-studio/masking-poster.webp" },
        },
        {
          eyebrow: "Déplacement 3D",
          title: "Entrez dans l'image.",
          text: "Déplacez une photo ou une vidéo dans son espace 3D pour animer un plan fixe.",
          media: { src: "Depth Studio/depth_studio_paralax.mp4", poster: "/media/extensions/depth-studio/parallax-poster.webp" },
        },
        {
          eyebrow: "Étalonnage par profondeur",
          title: "La couleur selon la distance.",
          text: "Créez des cartes d'émission pour étalonner vos images en profondeur, ou pour simuler des sources de lumière.",
          media: { src: "Depth Studio/depth_studio_grade.mp4", poster: "/media/extensions/depth-studio/grade-poster.webp" },
        },
        {
          eyebrow: "Transitions de profondeur",
          title: "Des transitions qui suivent la scène.",
          text: "Créez des transitions uniques entre vos plans.",
          media: { src: "Depth Studio/depth_studio_transitions.mp4", poster: "/media/extensions/depth-studio/transitions-poster.webp" },
        },
        {
          eyebrow: "Profondeur de champ",
          title: "Un vrai flou d'objectif, après le tournage.",
          text: "Ajoutez un flou de profondeur de champ réaliste et choisissez le point de netteté.",
          media: { src: "Depth Studio/depth_studio_depth_of_field.mp4", poster: "/media/extensions/depth-studio/depth-of-field-poster.webp" },
        },
      ],
      integration: {
        title: "Directement dans Final Cut Pro.",
        text: "Les effets et transitions de Depth Studio apparaissent dans les navigateurs de Final Cut Pro comme n'importe quel effet intégré. Pas d'application séparée, pas d'aller-retour.",
        steps: [
          { title: "Calculer la profondeur", text: "Appliquez l'effet Depth Map pour calculer la profondeur de votre plan." },
          { title: "Ajuster la carte", text: "Adoucissez ou réduisez la carte, ou créez vos propres Tuner Maps." },
          { title: "Ajouter des effets", text: "Combinez les effets de profondeur pour obtenir exactement le rendu voulu." },
        ],
      },
      // demo: {}, // Section « See it on a real project » masquée pour l'instant : décommenter pour la réafficher.
      faq: [
        { question: "Comment installer Depth Studio ?", answer: "Téléchargez Depth Studio, lancez l'installeur, puis ouvrez Final Cut Pro : les effets sont prêts pour votre premier projet." },
        { question: "Mon Mac est-il assez puissant pour Depth Studio ?", answer: "Depth Studio est optimisé pour Apple silicon et fonctionne sur tout Mac équipé d'une puce de la série M. Pour une expérience fluide, nous recommandons 16 Go de mémoire unifiée." },
        { question: "J'utilise Final Cut Pro sur deux Mac. Dois-je acheter deux licences ?", answer: "Non. Une seule licence peut être activée sur deux Mac : vous pouvez monter aussi bien sur votre Mac de bureau que sur votre portable." },
        { question: "Puis-je utiliser Depth Studio pour des projets clients ?", answer: "Oui. Vous pouvez utiliser Depth Studio pour des projets personnels et commerciaux, y compris pour vos clients, sans frais ni redevance supplémentaires." },
      ],
      closing: { title: "Vos images ont une troisième dimension.", text: "Cartes de profondeur, masques, profondeur de champ, mouvement 3D, étalonnage et transitions." },
      seo: { title: "Depth Studio — Cartes et effets de profondeur dans Final Cut Pro", description: "Calculez la carte de profondeur de n'importe quel plan pour le masquer, le flouter, le déplacer et l'étalonner en 3D, avec des transitions de profondeur, directement dans Final Cut Pro." },
    },
  },
};
