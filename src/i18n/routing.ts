import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Ajouter une langue : l'ajouter ici + créer messages/<locale>.json
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
