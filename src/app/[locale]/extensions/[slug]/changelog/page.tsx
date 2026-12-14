import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Hero } from "@/components/marketing/Hero";
import { Changelog } from "@/components/product/Changelog";
import { AppIcon } from "@/components/ui/StatusIcons";
import { TextLink } from "@/components/ui/TextLink";
import { getChangelog, getPlugin, getPlugins, staticSlugs } from "@/data/catalog";
import { extensionIcon } from "@/lib/media";
import { extensionShareImage, pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return staticSlugs(await getPlugins());
}

/**
 * Route bloquante : toute la page dépend du slug, la coquille partagée serait vide.
 * Pages pré-rendues au build (generateStaticParams), la réponse serveur reste rapide.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/extensions/[slug]/changelog">): Promise<Metadata> {
  const product = await getPlugin((await params).slug);
  if (!product) return {};
  const t = await getTranslations("Changelog");
  return pageMetadata({
    path: `/extensions/${product.slug}/changelog`,
    title: t("seoTitle", { name: product.name }),
    description: t("seoDescription", { name: product.name }),
    image: extensionShareImage(product.slug),
  });
}

/** Historique complet des versions d'une extension, avec le téléchargement de chaque archive. */
export default async function ChangelogPage({ params }: PageProps<"/[locale]/extensions/[slug]/changelog">) {
  const product = await getPlugin((await params).slug);
  if (!product) notFound();

  const changelog = await getChangelog(product);
  const t = await getTranslations("Changelog");
  const accent = { "--product-accent": product.accent } as CSSProperties;

  return (
    <div style={accent}>
      <Hero
        accent={product.accent}
        before={<AppIcon src={extensionIcon(product)} />}
        eyebrow={product.name}
        title={t("pageTitle")}
        lead={t("pageLead", { name: product.name })}
        actions={<TextLink href={`/extensions/${product.slug}`}>{t("backToProduct", { name: product.name })}</TextLink>}
      />

      <Section>
        <div className="wrap">
          {changelog.length > 0 ? (
            <>
              <Changelog entries={changelog} current={product.version.label} downloads />
              <p className="mt-8 text-sm text-fg-muted">{t("archiveNote")}</p>
            </>
          ) : (
            <p className="type-lead text-center">{t("empty")}</p>
          )}
        </div>
      </Section>
    </div>
  );
}
