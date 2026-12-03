import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Crosslink } from "@/components/marketing/Crosslink";
import { Hero } from "@/components/marketing/Hero";
import { ProductCards } from "@/components/product/ProductCards";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { getPlugins } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Extensions");
  return pageMetadata({ path: "/extensions", title: t("seoTitle"), description: t("seoDescription") });
}

/** Catalogue des extensions : même grille symétrique que l'accueil, sans limite. */
export default async function ExtensionsPage() {
  const t = await getTranslations("Extensions");
  const c = await getTranslations("Common");

  return (
    <>
      <Hero eyebrow={t("eyebrow")} eyebrowMuted title={t("title")} lead={t("lead")} />

      <Section tone="subtle" className="pt-16!">
        <div className="wrap-wide space-y-24">
          <ProductCards products={await getPlugins()} />
          <Reveal>
            <Crosslink title={t("crosslinkTitle")} text={t("crosslinkText")} action={<TextLink href="/assets">{c("browseAllAssets")}</TextLink>} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
