import { getTranslations } from "next-intl/server";

// Accueil provisoire : la structure définitive suit docs/structure-design.md
// une fois validée.
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <main className="surface-dark flex flex-1 flex-col items-center justify-center px-4 py-32 text-center">
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        {t("heroTitle")}
      </h1>
      <p className="mt-6 max-w-xl text-lg text-fg-muted sm:text-xl">
        {t("heroSubtitle")}
      </p>
      <a
        href="#"
        className="mt-10 rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-accent-hover"
      >
        {t("heroCta")}
      </a>
    </main>
  );
}
