import type { PluginEntry } from "../types";

/** PRODUIT FICTIF : à remplacer (voir trim-assist.ts pour un exemple complet). */
export const captionFlow: PluginEntry = {
  slug: "caption-flow",
  name: "Caption Flow",
  bundleId: "com.fcpxstudio.CaptionFlow",
  accent: "#a259ff",
  order: 2,
  featured: true,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
  "en": {
    "tagline": "Captions that keep up with your cut.",
    "heroTitle": "Captions that follow the edit.",
    "summary": "Styled, synced captions that follow every edit you make, without re-exporting anything.",
    "features": [
      {
        "eyebrow": "Live sync",
        "title": "Edits stay in sync.",
        "text": "Move, trim or ripple: captions follow automatically."
      },
      {
        "eyebrow": "Styles",
        "title": "Your look, everywhere.",
        "text": "Save caption styles and apply them across projects."
      }
    ],
    "faq": [
      {
        "question": "Can I use my license on two Macs?",
        "answer": "Yes. Each license includes two activations."
      }
    ],
    "seo": {
      "title": "Caption Flow — Captions that keep up with your cut.",
      "description": "Styled, synced captions that follow every edit you make, without re-exporting anything."
    }
  },
  "fr": {
    "tagline": "Des sous-titres qui suivent votre montage.",
    "heroTitle": "Des sous-titres qui suivent le montage.",
    "summary": "Des sous-titres stylés et synchronisés qui suivent chacune de vos modifications, sans rien réexporter.",
    "features": [
      {
        "eyebrow": "Synchro en direct",
        "title": "Le montage reste synchro.",
        "text": "Déplacez, raccourcissez, décalez : les sous-titres suivent automatiquement."
      },
      {
        "eyebrow": "Styles",
        "title": "Votre style, partout.",
        "text": "Enregistrez des styles de sous-titres et appliquez-les à tous vos projets."
      }
    ],
    "faq": [
      {
        "question": "Puis-je utiliser ma licence sur deux Mac ?",
        "answer": "Oui. Chaque licence inclut deux activations."
      }
    ],
    "seo": {
      "title": "Caption Flow — Des sous-titres qui suivent votre montage.",
      "description": "Des sous-titres stylés et synchronisés qui suivent chacune de vos modifications, sans rien réexporter."
    }
  }
},
};
