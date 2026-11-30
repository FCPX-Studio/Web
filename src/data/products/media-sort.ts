import type { PluginEntry } from "../types";

/** PRODUIT FICTIF : à remplacer (voir trim-assist.ts pour un exemple complet). */
export const mediaSort: PluginEntry = {
  slug: "media-sort",
  name: "Media Sort",
  bundleId: "com.fcpxstudio.MediaSort",
  accent: "#2dd4bf",
  order: 3,
  featured: true,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
  "en": {
    "tagline": "Organize your library before you edit.",
    "heroTitle": "Organize before you edit.",
    "summary": "Keywords, ratings and smart collections, applied to hundreds of clips in seconds.",
    "features": [
      {
        "eyebrow": "Smart keywords",
        "title": "Every clip, tagged.",
        "text": "Detects faces, shots and scenes to suggest keywords."
      },
      {
        "eyebrow": "Batch rating",
        "title": "Hundreds of clips at once.",
        "text": "Rate and reject in bulk with keyboard shortcuts."
      }
    ],
    "faq": [
      {
        "question": "Can I use my license on two Macs?",
        "answer": "Yes. Each license includes two activations."
      }
    ],
    "seo": {
      "title": "Media Sort — Organize your library before you edit.",
      "description": "Keywords, ratings and smart collections, applied to hundreds of clips in seconds."
    }
  },
  "fr": {
    "tagline": "Organisez votre bibliothèque avant de monter.",
    "heroTitle": "Organisez avant de monter.",
    "summary": "Mots-clés, notes et collections intelligentes, appliqués à des centaines de plans en quelques secondes.",
    "features": [
      {
        "eyebrow": "Mots-clés intelligents",
        "title": "Chaque plan, étiqueté.",
        "text": "Détecte visages, valeurs de plan et scènes pour proposer des mots-clés."
      },
      {
        "eyebrow": "Notation par lots",
        "title": "Des centaines de plans d'un coup.",
        "text": "Notez et rejetez en masse avec des raccourcis clavier."
      }
    ],
    "faq": [
      {
        "question": "Puis-je utiliser ma licence sur deux Mac ?",
        "answer": "Oui. Chaque licence inclut deux activations."
      }
    ],
    "seo": {
      "title": "Media Sort — Organisez votre bibliothèque avant de monter.",
      "description": "Mots-clés, notes et collections intelligentes, appliqués à des centaines de plans en quelques secondes."
    }
  }
},
};
