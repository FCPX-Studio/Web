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
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  media: {
    heroVideo: "Depth Studio/depth_studio_hero.mp4",
    poster: "/media/extensions/depth-studio/hero-poster.webp",
  },
  languages: ["English", "Français"],
  content: {
    en: {
      tagline: "Your footage has a third dimension.",
      heroTitle: "Edit in depth.",
      summary: "Computes the depth map of any clip, then uses it to mask, blur, move and grade your footage in 3D, right inside Final Cut Pro. Depth transitions included.",
      benefit: {
        title: "No rotoscoping. No depth camera.",
        text: "Depth Studio reads the depth of a regular video, making it as easy to separate a subject from its background as it is to crop a clip.",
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
          eyebrow: "Depth of field",
          title: "Real lens blur, after the shoot.",
          text: "Add a realistic depth of field blur and choose the focus point.",
          media: { src: "Depth Studio/depth_studio_depth_of_field.mp4", poster: "/media/extensions/depth-studio/depth-of-field-poster.webp" },
        },
        {
          eyebrow: "3D displacement",
          title: "Move inside the image.",
          text: "Displace a photo or a video in its 3D space to bring motion to a static shot.",
          media: { src: "Depth Studio/depth_studio_paralax.mp4", poster: "/media/extensions/depth-studio/parallax-poster.webp" },
        },
        { eyebrow: "Depth grading", title: "Color with distance.", text: "Use the depth map as a mask to grade each plane of the image differently." },
        {
          eyebrow: "Depth transitions",
          title: "Transitions that follow the scene.",
          text: "Depth-based transitions ship with Depth Studio, ready in the Transitions browser.",
          media: { src: "Depth Studio/depth_studio_transitions.mp4", poster: "/media/extensions/depth-studio/transitions-poster.webp" },
        },
      ],
      integration: {
        title: "Right inside Final Cut Pro.",
        text: "Depth Studio's effects and transitions appear in Final Cut Pro's browsers like any built-in effect. No separate app, no round-trip.",
        steps: [
          { title: "Install", text: "Open the installer. Depth Studio is added to Final Cut Pro automatically." },
          { title: "Activate", text: "Enter the license key you received by email." },
          { title: "Apply", text: "Drag an effect onto your clip, or a transition between two clips." },
        ],
      },
      demo: {},
      faq: [
        { question: "Do I need footage shot with a depth camera?", answer: "No. Depth Studio computes the depth map from a regular video or photo." },
        { question: "Does Depth Studio modify my original media?", answer: "No. Its effects and transitions are applied on your timeline: your original files are never touched." },
        { question: "Are the depth transitions included?", answer: "Yes. They ship with Depth Studio, at no extra cost." },
      ],
      closing: { title: "Your footage has a third dimension.", text: "Depth maps, masks, depth of field, 3D motion, grading and transitions." },
      seo: { title: "Depth Studio — Depth maps and depth effects in Final Cut Pro", description: "Compute the depth map of any clip to mask, blur, move and grade it in 3D, with depth transitions, directly in Final Cut Pro." },
    },
    fr: {
      tagline: "Vos images ont une troisième dimension.",
      heroTitle: "Montez en profondeur.",
      summary: "Calcule la carte de profondeur de n'importe quel plan, puis l'utilise pour masquer, flouter, déplacer et étalonner vos images en 3D, directement dans Final Cut Pro. Transitions de profondeur incluses.",
      benefit: {
        title: "Sans rotoscopie. Sans caméra de profondeur.",
        text: "Depth Studio lit la profondeur d'une vidéo classique : séparer un sujet de son arrière-plan devient aussi simple que recadrer un plan.",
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
          eyebrow: "Profondeur de champ",
          title: "Un vrai flou d'objectif, après le tournage.",
          text: "Ajoutez un flou de profondeur de champ réaliste et choisissez le point de netteté.",
          media: { src: "Depth Studio/depth_studio_depth_of_field.mp4", poster: "/media/extensions/depth-studio/depth-of-field-poster.webp" },
        },
        {
          eyebrow: "Déplacement 3D",
          title: "Entrez dans l'image.",
          text: "Déplacez une photo ou une vidéo dans son espace 3D pour animer un plan fixe.",
          media: { src: "Depth Studio/depth_studio_paralax.mp4", poster: "/media/extensions/depth-studio/parallax-poster.webp" },
        },
        { eyebrow: "Étalonnage par profondeur", title: "La couleur selon la distance.", text: "Utilisez la carte de profondeur comme masque pour étalonner chaque plan de l'image différemment." },
        {
          eyebrow: "Transitions de profondeur",
          title: "Des transitions qui suivent la scène.",
          text: "Des transitions basées sur la profondeur sont fournies avec Depth Studio, prêtes dans le navigateur de transitions.",
          media: { src: "Depth Studio/depth_studio_transitions.mp4", poster: "/media/extensions/depth-studio/transitions-poster.webp" },
        },
      ],
      integration: {
        title: "Directement dans Final Cut Pro.",
        text: "Les effets et transitions de Depth Studio apparaissent dans les navigateurs de Final Cut Pro comme n'importe quel effet intégré. Pas d'application séparée, pas d'aller-retour.",
        steps: [
          { title: "Installer", text: "Ouvrez l'installeur. Depth Studio est ajouté automatiquement à Final Cut Pro." },
          { title: "Activer", text: "Saisissez la clé de licence reçue par e-mail." },
          { title: "Appliquer", text: "Glissez un effet sur votre plan, ou une transition entre deux plans." },
        ],
      },
      demo: {},
      faq: [
        { question: "Faut-il des images tournées avec une caméra de profondeur ?", answer: "Non. Depth Studio calcule la carte de profondeur à partir d'une vidéo ou d'une photo classique." },
        { question: "Depth Studio modifie-t-il mes médias d'origine ?", answer: "Non. Ses effets et transitions sont appliqués dans votre timeline : vos fichiers d'origine ne sont jamais modifiés." },
        { question: "Les transitions de profondeur sont-elles incluses ?", answer: "Oui. Elles sont fournies avec Depth Studio, sans surcoût." },
      ],
      closing: { title: "Vos images ont une troisième dimension.", text: "Cartes de profondeur, masques, profondeur de champ, mouvement 3D, étalonnage et transitions." },
      seo: { title: "Depth Studio — Cartes et effets de profondeur dans Final Cut Pro", description: "Calculez la carte de profondeur de n'importe quel plan pour le masquer, le flouter, le déplacer et l'étalonner en 3D, avec des transitions de profondeur, directement dans Final Cut Pro." },
    },
  },
};
