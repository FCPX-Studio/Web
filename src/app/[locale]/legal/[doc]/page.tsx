import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { site } from "@/config/site";

const DOCS = ["terms", "privacy", "refunds", "notice"] as const;
type Doc = (typeof DOCS)[number];
const isDoc = (value: string): value is Doc => (DOCS as readonly string[]).includes(value);

export function generateStaticParams() {
  return DOCS.map((doc) => ({ doc }));
}

/**
 * Route bloquante : toute la page dépend du document, la coquille partagée serait vide.
 * Pages pré-rendues au build (generateStaticParams), la réponse serveur reste rapide.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  if (!isDoc(doc)) return {};
  const t = await getTranslations("Legal");
  return { title: `${t(`docs.${doc}.title`)} — ${site.name}`, description: t(`docs.${doc}.seoDescription`) };
}

/**
 * Gabarit unique des pages légales (colonne de 680 px).
 * Textes : messages/{en,fr}.json (Legal.docs). `text` accepte une chaîne ou une liste de paragraphes.
 */
export default async function LegalPage({ params }: PageProps<"/[locale]/legal/[doc]">) {
  const { doc } = await params;
  if (!isDoc(doc)) notFound();

  const t = await getTranslations("Legal");
  const format = await getFormatter();
  const sections = t.raw(`docs.${doc}.sections`) as { title: string; text: string | string[] }[];

  return (
    <article className="section-y">
      <div className="wrap max-w-[calc(680px+2*var(--gutter))]">
        <h1 className="type-h2">{t(`docs.${doc}.title`)}</h1>
        <p className="mt-4 text-sm text-fg-muted">
          {t("updated", { date: format.dateTime(new Date(site.legalUpdated), { dateStyle: "long" }) })}
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-[21px] font-semibold tracking-tight">{section.title}</h2>
              <div className="space-y-3 text-fg-muted">
                {[section.text].flat().map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
