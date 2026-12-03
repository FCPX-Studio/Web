import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { AssetCards } from "@/components/asset/AssetCards";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Hero } from "@/components/marketing/Hero";
import { HeroReel } from "@/components/marketing/HeroReel";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { Testimonial } from "@/components/marketing/Testimonial";
import { ValueProps } from "@/components/marketing/ValueProps";
import { ProductCards } from "@/components/product/ProductCards";
import { BadgeList } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { getFeaturedAssets, getFeaturedPlugins, requirementBadges } from "@/data/catalog";
import { resolvedHeroReel } from "@/data/hero-reel";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, siteJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return pageMetadata({ path: "", title: t("title"), description: t("description") });
}

/** Accueil : intention « marque » (structure-design.md § 3.1). */
export default async function HomePage() {
  const t = await getTranslations("Home");
  const c = await getTranslations("Common");

  const [products, featuredAssets] = await Promise.all([getFeaturedPlugins(), getFeaturedAssets()]);
  const flagship = products[0];

  const primaryActions = (
    <>
      <Button href="/extensions">{c("exploreExtensions")}</Button>
      {flagship && <TextLink href={`/extensions/${flagship.slug}`}>{t("discover", { name: flagship.name })}</TextLink>}
    </>
  );

  const m = await getTranslations("Metadata");

  return (
    <>
      <JsonLd data={await siteJsonLd(m("description"))} />
      {/* 1. Hero de marque */}
      <Hero
        full
        eyebrow={t("heroEyebrow")}
        eyebrowMuted
        title={t("heroTitle")}
        lead={t("heroSubtitle")}
        actions={primaryActions}
        mediaClassName="sm:-mt-16"
        media={
          <Reveal className="mix-blend-screen">
            {/* Mode screen sur le Reveal : son opacité/transform crée un contexte d'empilement qui isolerait les vidéos du fond */}
            <HeroReel className="max-sm:scale-125" clips={resolvedHeroReel()} />
          </Reveal>
        }
      />

      {/* 2. Proposition de valeur */}
      <Section>
        <div className="wrap">
          <Reveal>
            <SectionHeading title={t("valuesTitle")} lead={t("valuesLead")} className="mb-18" />
          </Reveal>
          <ValueProps
            items={[
              { icon: "palette", ...t.raw("values.creativity") },
              { icon: "sparkle", ...t.raw("values.simplicity") },
              { icon: "shield", ...t.raw("values.reliability") },
              { icon: "layers", ...t.raw("values.integration") },
            ]}
          />
        </div>
      </Section>

      {/* 3. Extensions mises en avant, puis témoignage, sur un dégradé bleu-violet partant du coin supérieur gauche */}
      <Section tone="dark" id="extensions" className="bg-linear-to-br from-[#1e1a4d] via-black via-60% to-black [--card:#151515]">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading className="mb-16" title={t("extensionsTitle")} action={<TextLink href="/extensions">{c("seeAllExtensions")}</TextLink>} />
          </Reveal>
          <ProductCards products={products} />
        </div>
        <div className="mt-24 lg:mt-32">
          <Testimonial quote={t("testimonial.quote")} author={t("testimonial.author")} />
        </div>
      </Section>

      {/* 4. Conçu pour Final Cut Pro */}
      {flagship && (
        <Section>
          <Reveal className="wrap text-center">
            <SectionHeading
              eyebrow={<span className="text-accent">{t("nativeEyebrow")}</span>}
              title={t("nativeTitle")}
              lead={t("nativeLead")}
            />
            <div className="mt-10">
              <BadgeList
                items={[
                  ...requirementBadges(flagship.requirements),
                  t("nativeBadges.appleSilicon"),
                  t("nativeBadges.lifetime"),
                ]}
              />
            </div>
          </Reveal>
        </Section>
      )}

      {/* 5. Assets gratuits */}
      <Section tone="dark" id="assets">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading
              align="split"
              className="mb-12"
              eyebrow={<span className="text-[#30d158]">{t("assetsEyebrow")}</span>}
              title={t("assetsTitle")}
              lead={t("assetsLead")}
              action={<TextLink href="/assets">{c("browseAllAssets")}</TextLink>}
            />
          </Reveal>
          <AssetCards assets={featuredAssets} />
        </div>
      </Section>

      {/* 6. CTA final */}
      <FinalCta title={t("finalTitle")} lead={t("finalLead")} actions={primaryActions} />
    </>
  );
}
