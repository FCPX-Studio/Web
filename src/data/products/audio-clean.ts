import type { PluginEntry } from "../types";

/** PRODUIT FICTIF : à remplacer (voir trim-assist.ts pour un exemple complet). */
export const audioClean: PluginEntry = {
  slug: "audio-clean",
  name: "Audio Clean",
  bundleId: "com.fcpxstudio.AudioClean",
  accent: "#64d2ff",
  order: 5,
  featured: false,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
  "en": {
    "tagline": "Dialogue that sounds right, instantly.",
    "heroTitle": "Clean dialogue, instantly.",
    "summary": "Leveling, noise reduction and de-essing tuned for spoken word.",
    "features": [
      {
        "eyebrow": "Leveling",
        "title": "Every voice, same level.",
        "text": "Balances speakers automatically across the timeline."
      },
      {
        "eyebrow": "Noise reduction",
        "title": "Rooms disappear.",
        "text": "Removes hum, hiss and room tone without artifacts."
      }
    ],
    "faq": [
      {
        "question": "Can I use my license on two Macs?",
        "answer": "Yes. Each license includes two activations."
      }
    ],
    "seo": {
      "title": "Audio Clean — Dialogue that sounds right, instantly.",
      "description": "Leveling, noise reduction and de-essing tuned for spoken word."
    }
  },
  "fr": {
    "tagline": "Des dialogues au bon son, instantanément.",
    "heroTitle": "Des dialogues propres, instantanément.",
    "summary": "Nivellement, réduction de bruit et de-essing pensés pour la voix.",
    "features": [
      {
        "eyebrow": "Nivellement",
        "title": "Toutes les voix au même niveau.",
        "text": "Équilibre automatiquement les intervenants sur toute la timeline."
      },
      {
        "eyebrow": "Réduction de bruit",
        "title": "Les pièces disparaissent.",
        "text": "Supprime ronflements, souffle et réverbération sans artefacts."
      }
    ],
    "faq": [
      {
        "question": "Puis-je utiliser ma licence sur deux Mac ?",
        "answer": "Oui. Chaque licence inclut deux activations."
      }
    ],
    "seo": {
      "title": "Audio Clean — Des dialogues au bon son, instantanément.",
      "description": "Nivellement, réduction de bruit et de-essing pensés pour la voix."
    }
  }
},
};
