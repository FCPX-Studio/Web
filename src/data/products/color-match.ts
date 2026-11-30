import type { PluginEntry } from "../types";

/** PRODUIT FICTIF : à remplacer (voir trim-assist.ts pour un exemple complet). */
export const colorMatch: PluginEntry = {
  slug: "color-match",
  name: "Color Match",
  bundleId: "com.fcpxstudio.ColorMatch",
  accent: "#ffd60a",
  order: 4,
  featured: false,
  requirements: { fcp: "10.6", macos: "13", appleSilicon: true, intel: true },
  languages: ["English", "Français"],
  content: {
  "en": {
    "tagline": "Consistent color across every camera.",
    "heroTitle": "Every camera, one look.",
    "summary": "Matches shots from different cameras to a reference frame in one click.",
    "features": [
      {
        "eyebrow": "Reference match",
        "title": "One click, one look.",
        "text": "Pick a reference frame and match every clip to it."
      },
      {
        "eyebrow": "Skin tones",
        "title": "Faces stay natural.",
        "text": "Protects skin tones while correcting the rest of the image."
      }
    ],
    "faq": [
      {
        "question": "Can I use my license on two Macs?",
        "answer": "Yes. Each license includes two activations."
      }
    ],
    "seo": {
      "title": "Color Match — Consistent color across every camera.",
      "description": "Matches shots from different cameras to a reference frame in one click."
    }
  },
  "fr": {
    "tagline": "Une colorimétrie cohérente entre toutes vos caméras.",
    "heroTitle": "Toutes les caméras, un seul rendu.",
    "summary": "Harmonise les plans de différentes caméras sur une image de référence, en un clic.",
    "features": [
      {
        "eyebrow": "Référence",
        "title": "Un clic, un rendu.",
        "text": "Choisissez une image de référence et harmonisez tous les plans."
      },
      {
        "eyebrow": "Carnations",
        "title": "Des visages naturels.",
        "text": "Préserve les carnations tout en corrigeant le reste de l'image."
      }
    ],
    "faq": [
      {
        "question": "Puis-je utiliser ma licence sur deux Mac ?",
        "answer": "Oui. Chaque licence inclut deux activations."
      }
    ],
    "seo": {
      "title": "Color Match — Une colorimétrie cohérente entre toutes vos caméras.",
      "description": "Harmonise les plans de différentes caméras sur une image de référence, en un clic."
    }
  }
},
};
