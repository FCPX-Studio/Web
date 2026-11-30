import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { AssetCards } from "@/components/asset/AssetCards";
import { BeforeAfter, BenefitStats } from "@/components/marketing/BeforeAfter";
import { FcpMockup } from "@/components/marketing/FcpMockup";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Hero } from "@/components/marketing/Hero";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { Steps } from "@/components/marketing/Steps";
import { Testimonial } from "@/components/marketing/Testimonial";
import { ValueProps } from "@/components/marketing/ValueProps";
import { ProductCards } from "@/components/product/ProductCards";
import { BadgeList } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { getFeaturedAssets, getFeaturedPlugins, requirementBadges } from "@/data/catalog";
import { getLocaleContent } from "@/data/content";

/** Accueil : intention « marque » (structure-design.md § 3.1). */
export default async function HomePage() {
  const t = await getTranslations("Home");
  const c = await getTranslations("Common");

  const [products, featuredAssets] = await Promise.all([getFeaturedPlugins(), getFeaturedAssets()]);
  const flagship = products[0];
  const benefit = flagship && (await getLocaleContent(flagship)).benefit;

  const primaryActions = (
    <>
      <Button href="/extensions">{c("exploreExtensions")}</Button>
      {flagship && <TextLink href={`/extensions/${flagship.slug}`}>{t("discover", { name: flagship.name })}</TextLink>}
    </>
  );

  return (
    <>
      {/* 1. Hero de marque */}
      <Hero
        full
        eyebrow={t("heroEyebrow")}
        eyebrowMuted
        title={t("heroTitle")}
        lead={t("heroSubtitle")}
        actions={primaryActions}
        media={
          <Reveal style={{ "--product-accent": flagship?.accent } as CSSProperties}>
            <FcpMockup />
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

      {/* 3. Extensions mises en avant */}
      <Section tone="subtle" id="extensions">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading className="mb-16" title={t("extensionsTitle")} action={<TextLink href="/extensions">{c("seeAllExtensions")}</TextLink>} />
          </Reveal>
          <ProductCards products={products} />
        </div>
      </Section>

      {/* 4. Démonstration du workflow (produit phare) */}
      {flagship && (
        <Section tone="dark" style={{ "--product-accent": flagship.accent } as CSSProperties}>
          <div className="wrap">
            <Reveal>
              <SectionHeading title={t("workflowTitle")} lead={t("workflowLead")} />
            </Reveal>
            <Reveal className="mt-14">
              <BeforeAfter beforeLabel={c("before")} afterLabel={c("after")} label={c("compare")} sliderLabel={c("comparePosition")} />
            </Reveal>
            {benefit?.before && benefit.after && (
              <Reveal>
                <BenefitStats items={[benefit.before, { ...benefit.after, accent: true }]} />
              </Reveal>
            )}
            <Reveal className="mt-24">
              <Steps items={t.raw("workflowSteps")} />
            </Reveal>
          </div>
        </Section>
      )}

      {/* 5. Conçu pour Final Cut Pro */}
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

      {/* 6. Assets gratuits */}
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

      {/* 7. Témoignage */}
      <Section tone="subtle">
        <Testimonial quote={t("testimonial.quote")} author={t("testimonial.author")} />
      </Section>

      {/* 8. CTA final */}
      <FinalCta title={t("finalTitle")} lead={t("finalLead")} actions={primaryActions} />
    </>
  );
}
