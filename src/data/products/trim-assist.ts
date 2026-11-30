import type { PluginEntry } from "../types";

/**
 * PRODUIT FICTIF servant de modèle : remplacer textes, identifiants et médias
 * par ceux d'une extension réelle. Les valeurs "TODO" doivent être renseignées.
 */
export const trimAssist: PluginEntry = {
  slug: "trim-assist",
  name: "Trim Assist",
  bundleId: "com.fcpxstudio.TrimAssist",
  accent: "#ff6b3d",
  order: 1,
  featured: true,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
    en: {
      tagline: "Rough cut in minutes, not hours.",
      heroTitle: "Rough cut in minutes.",
      summary: "Detects silences, repeated takes and false starts, then assembles a clean first cut directly on your Final Cut Pro timeline.",
      benefit: {
        title: "45 minutes of cleanup. Now two.",
        text: "Interviews, podcasts, vlogs: Trim Assist handles the tedious first pass so you can start where the real editing begins.",
        before: { value: "45 min", label: "Manual cleanup" },
        after: { value: "2 min", label: "With Trim Assist" },
      },
      useCases: [
        { icon: "mic", title: "Interviews", text: "Remove hesitations and dead air across hours of rushes." },
        { icon: "play", title: "YouTube & vlogs", text: "Keep the best take of every sentence, automatically." },
        { icon: "wave", title: "Podcasts", text: "Multicam podcasts cleaned up without touching the sync." },
      ],
      features: [
        { eyebrow: "Silence detection", title: "Hears what you don't need.", text: "Adjustable threshold and padding, so cuts never feel abrupt." },
        { eyebrow: "Take selection", title: "Keeps the best take.", text: "Repeated sentences are grouped and the last complete take is kept by default." },
        { eyebrow: "Non-destructive", title: "Every cut stays editable.", text: "The result is a regular Final Cut Pro timeline. Nothing is rendered, nothing is lost." },
      ],
      integration: {
        title: "Right inside the Inspector.",
        text: "Trim Assist appears in Final Cut Pro like any built-in effect. No separate app, no round-trip.",
        steps: [
          { title: "Install", text: "Open the installer. Trim Assist is added to Final Cut Pro automatically." },
          { title: "Activate", text: "Enter the license key you received by email. Two Macs included." },
          { title: "Apply", text: "Drag Trim Assist onto your clip from the Effects browser." },
        ],
      },
      demo: {},
      faq: [
        { question: "Does Trim Assist modify my original media?", answer: "No. It only creates edits on your timeline. Your original files are never touched." },
        { question: "Can I use my license on two Macs?", answer: "Yes. Each license includes two activations. You can move an activation to another Mac at any time." },
        { question: "How does the free trial work?", answer: "Click “Try free for 7 days” and enter your email: you receive a trial key and the download link. The trial includes every feature for 7 days." },
      ],
      closing: { title: "Start where the real editing begins.", text: "Silence detection, take selection, non-destructive cuts." },
      seo: { title: "Trim Assist — Rough cut in minutes in Final Cut Pro", description: "Detect silences and repeated takes, and build a clean first cut directly in Final Cut Pro." },
    },
    fr: {
      tagline: "Un premier montage en minutes, pas en heures.",
      heroTitle: "Le dérushage en quelques minutes.",
      summary: "Détecte les silences, les prises répétées et les faux départs, puis assemble un premier montage propre directement dans la timeline de Final Cut Pro.",
      benefit: {
        title: "45 minutes de nettoyage. Deux, désormais.",
        text: "Interviews, podcasts, vlogs : Trim Assist se charge du premier passage fastidieux pour que vous commenciez là où le vrai montage commence.",
        before: { value: "45 min", label: "Nettoyage manuel" },
        after: { value: "2 min", label: "Avec Trim Assist" },
      },
      useCases: [
        { icon: "mic", title: "Interviews", text: "Supprimez hésitations et blancs sur des heures de rushes." },
        { icon: "play", title: "YouTube et vlogs", text: "Gardez automatiquement la meilleure prise de chaque phrase." },
        { icon: "wave", title: "Podcasts", text: "Des podcasts multicam nettoyés sans toucher à la synchro." },
      ],
      features: [
        { eyebrow: "Détection des silences", title: "Entend ce dont vous n'avez pas besoin.", text: "Seuil et marges réglables, pour des coupes jamais abruptes." },
        { eyebrow: "Choix des prises", title: "Garde la meilleure prise.", text: "Les phrases répétées sont regroupées et la dernière prise complète est conservée par défaut." },
        { eyebrow: "Non destructif", title: "Chaque coupe reste modifiable.", text: "Le résultat est une timeline Final Cut Pro classique. Rien n'est rendu, rien n'est perdu." },
      ],
      integration: {
        title: "Directement dans l'Inspecteur.",
        text: "Trim Assist apparaît dans Final Cut Pro comme n'importe quel effet intégré. Pas d'application séparée, pas d'aller-retour.",
        steps: [
          { title: "Installer", text: "Ouvrez l'installeur. Trim Assist est ajouté automatiquement à Final Cut Pro." },
          { title: "Activer", text: "Saisissez la clé de licence reçue par e-mail. Deux Mac inclus." },
          { title: "Appliquer", text: "Glissez Trim Assist sur votre plan depuis le navigateur d'effets." },
        ],
      },
      demo: {},
      faq: [
        { question: "Trim Assist modifie-t-il mes médias d'origine ?", answer: "Non. Il crée uniquement des coupes dans votre timeline. Vos fichiers d'origine ne sont jamais modifiés." },
        { question: "Puis-je utiliser ma licence sur deux Mac ?", answer: "Oui. Chaque licence inclut deux activations. Vous pouvez transférer une activation vers un autre Mac à tout moment." },
        { question: "Comment fonctionne l'essai gratuit ?", answer: "Cliquez sur « Essayer gratuitement 7 jours » et saisissez votre e-mail : vous recevez une clé d'essai et le lien de téléchargement. L'essai inclut toutes les fonctionnalités pendant 7 jours." },
      ],
      closing: { title: "Commencez là où le vrai montage commence.", text: "Détection des silences, choix des prises, coupes non destructives." },
      seo: { title: "Trim Assist — Le dérushage en quelques minutes dans Final Cut Pro", description: "Détectez silences et prises répétées, et obtenez un premier montage propre directement dans Final Cut Pro." },
    },
  },
};
