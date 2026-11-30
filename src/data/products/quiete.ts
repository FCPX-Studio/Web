import type { PluginEntry } from "../types";
// Import : URL avec empreinte du contenu (cache invalidé à chaque remplacement).
import banner from "../../../public/media/extensions/quiete/banner.jpg";

/** TODO : vérifier `requirements` et `languages`, ajouter les médias. */
export const quiete: PluginEntry = {
  slug: "quiete",
  name: "Quiete",
  bundleId: "com.fcpxstudio.Quiete",
  accent: "#5e9eff",
  order: 7,
  featured: false,
  icon: true,
  banner,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
    en: {
      tagline: "Keep the voice. Lose the rest.",
      heroTitle: "Every sound, on its own.",
      summary: "Isolates voices from background ambiance and music, splits a song into its instruments and removes reverb, right inside Final Cut Pro.",
      benefit: {
        title: "The take you thought was lost.",
        text: "A noisy street, a loud venue, an echoing room: Quiete pulls the voice out of the mix, so the take stays in the edit.",
      },
      useCases: [
        { icon: "mic", title: "Interviews on location", text: "Remove traffic, wind and crowd noise behind your speaker." },
        { icon: "wave", title: "Music and stems", text: "Separate vocals, drums, bass and other instruments from a single track." },
        { icon: "speaker", title: "Echoing rooms", text: "Take the reverb out of a hall, a church or an empty room." },
      ],
      features: [
        { eyebrow: "Voice isolation", title: "Only the voice remains.", text: "Separates dialogue from background ambiance and music, then lets you mix them back to taste." },
        { eyebrow: "Stem separation", title: "One song, every instrument.", text: "Decomposes a music track into separate instruments, to rebalance, mute or reuse each one." },
        { eyebrow: "Dereverb", title: "The room disappears.", text: "Removes the reverb of a clip for a dry, close sound." },
      ],
      integration: {
        title: "An audio effect like any other.",
        text: "Quiete appears in Final Cut Pro's Effects browser. No separate app, no export, no round-trip.",
        steps: [
          { title: "Install", text: "Open the installer. Quiete is added to Final Cut Pro automatically." },
          { title: "Activate", text: "Enter the license key you received by email." },
          { title: "Apply", text: "Drag Quiete onto your audio clip from the Effects browser." },
        ],
      },
      demo: {},
      faq: [
        { question: "Does Quiete modify my original media?", answer: "No. It's an effect on your clip: your original files are never touched, and you can disable it at any time." },
        { question: "Can I keep a bit of the background?", answer: "Yes. You choose how much of each separated part goes back into the mix." },
      ],
      closing: { title: "Keep the voice. Lose the rest.", text: "Voice isolation, stem separation, dereverb." },
      seo: { title: "Quiete — Isolate voices and instruments in Final Cut Pro", description: "Isolate voices from ambiance and music, separate instruments and remove reverb, directly in Final Cut Pro." },
    },
    fr: {
      tagline: "Gardez la voix. Oubliez le reste.",
      heroTitle: "Chaque son, séparément.",
      summary: "Isole les voix de l'ambiance et de la musique, sépare une musique en instruments et supprime la réverbération, directement dans Final Cut Pro.",
      benefit: {
        title: "La prise que vous pensiez perdue.",
        text: "Une rue bruyante, une salle de concert, une pièce qui résonne : Quiete extrait la voix du mélange, et la prise reste au montage.",
      },
      useCases: [
        { icon: "mic", title: "Interviews en extérieur", text: "Supprimez circulation, vent et foule derrière votre intervenant." },
        { icon: "wave", title: "Musique et stems", text: "Séparez voix, batterie, basse et autres instruments d'une seule piste." },
        { icon: "speaker", title: "Pièces qui résonnent", text: "Retirez la réverbération d'une salle, d'une église ou d'une pièce vide." },
      ],
      features: [
        { eyebrow: "Isolation de la voix", title: "Il ne reste que la voix.", text: "Sépare les dialogues de l'ambiance et de la musique, puis vous laisse les remixer à votre goût." },
        { eyebrow: "Séparation des instruments", title: "Une musique, chaque instrument.", text: "Décompose une piste musicale en instruments séparés, pour rééquilibrer, couper ou réutiliser chacun d'eux." },
        { eyebrow: "Déréverbération", title: "La pièce disparaît.", text: "Supprime la réverbération d'un plan pour un son sec et proche." },
      ],
      integration: {
        title: "Un effet audio comme les autres.",
        text: "Quiete apparaît dans le navigateur d'effets de Final Cut Pro. Pas d'application séparée, pas d'export, pas d'aller-retour.",
        steps: [
          { title: "Installer", text: "Ouvrez l'installeur. Quiete est ajouté automatiquement à Final Cut Pro." },
          { title: "Activer", text: "Saisissez la clé de licence reçue par e-mail." },
          { title: "Appliquer", text: "Glissez Quiete sur votre plan audio depuis le navigateur d'effets." },
        ],
      },
      demo: {},
      faq: [
        { question: "Quiete modifie-t-il mes médias d'origine ?", answer: "Non. C'est un effet appliqué au plan : vos fichiers d'origine ne sont jamais modifiés, et vous pouvez le désactiver à tout moment." },
        { question: "Puis-je garder un peu de l'ambiance ?", answer: "Oui. Vous choisissez la part de chaque élément séparé qui revient dans le mixage." },
      ],
      closing: { title: "Gardez la voix. Oubliez le reste.", text: "Isolation de la voix, séparation des instruments, déréverbération." },
      seo: { title: "Quiete — Isolez voix et instruments dans Final Cut Pro", description: "Isolez les voix de l'ambiance et de la musique, séparez les instruments et supprimez la réverbération, directement dans Final Cut Pro." },
    },
  },
};
