import type { PluginEntry } from "../types";

/** PRODUIT FICTIF : à remplacer (voir trim-assist.ts pour un exemple complet). */
export const multicamSync: PluginEntry = {
  slug: "multicam-sync",
  name: "Multicam Sync",
  bundleId: "com.fcpxstudio.MulticamSync",
  accent: "#ff375f",
  order: 6,
  featured: false,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
  "en": {
    "tagline": "Sync every angle, even without timecode.",
    "heroTitle": "Every angle, in sync.",
    "summary": "Aligns cameras and external audio by waveform, then builds your multicam clip.",
    "features": [
      {
        "eyebrow": "Waveform sync",
        "title": "No timecode needed.",
        "text": "Aligns every source using their audio."
      },
      {
        "eyebrow": "Drift correction",
        "title": "Long takes stay aligned.",
        "text": "Compensates clock drift on recordings longer than an hour."
      }
    ],
    "faq": [
      {
        "question": "Can I use my license on two Macs?",
        "answer": "Yes. Each license includes two activations."
      }
    ],
    "seo": {
      "title": "Multicam Sync — Sync every angle, even without timecode.",
      "description": "Aligns cameras and external audio by waveform, then builds your multicam clip."
    }
  },
  "fr": {
    "tagline": "Synchronisez chaque angle, même sans timecode.",
    "heroTitle": "Chaque angle, synchronisé.",
    "summary": "Aligne caméras et audio externe par forme d'onde, puis crée votre plan multicam.",
    "features": [
      {
        "eyebrow": "Synchro par forme d'onde",
        "title": "Pas besoin de timecode.",
        "text": "Aligne toutes les sources grâce à leur audio."
      },
      {
        "eyebrow": "Correction de dérive",
        "title": "Les longues prises restent alignées.",
        "text": "Compense la dérive d'horloge sur les enregistrements de plus d'une heure."
      }
    ],
    "faq": [
      {
        "question": "Puis-je utiliser ma licence sur deux Mac ?",
        "answer": "Oui. Chaque licence inclut deux activations."
      }
    ],
    "seo": {
      "title": "Multicam Sync — Synchronisez chaque angle, même sans timecode.",
      "description": "Aligne caméras et audio externe par forme d'onde, puis crée votre plan multicam."
    }
  }
},
};
