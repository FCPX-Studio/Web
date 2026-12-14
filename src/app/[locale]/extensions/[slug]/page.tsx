import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Changelog } from "@/components/product/Changelog";
import { BuyButton } from "@/components/commerce/BuyButton";
import { buyLabel, licenseTerms } from "@/components/commerce/labels";
import { Price, PriceText } from "@/components/commerce/Price";
import { ProductSubnav } from "@/components/layout/ProductSubnav";
import { Section } from "@/components/layout/Section";
import { BeforeAfter, BenefitStats } from "@/components/marketing/BeforeAfter";
import { Faq } from "@/components/marketing/Faq";
import { FcpMockup } from "@/components/marketing/FcpMockup";
import { FeatureBlock } from "@/components/marketing/FeatureBlock";
import { FeatureVisual } from "@/components/marketing/FeatureVisual";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Hero } from "@/components/marketing/Hero";
import { HeroReel } from "@/components/marketing/HeroReel";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { SpecsTable } from "@/components/marketing/SpecsTable";
import { Steps } from "@/components/marketing/Steps";
import { Tiles } from "@/components/marketing/Tiles";
import { BadgeList } from "@/components/ui/Badge";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { YouTubeVideo } from "@/components/ui/YouTubeVideo";
import { Reveal } from "@/components/ui/Reveal";
import { AppIcon } from "@/components/ui/StatusIcons";
import { TextLink } from "@/components/ui/TextLink";
import { formatPrice, getChangelog, getPlugin, getPlugins, macosName, mainLicense, paidLicenses, requirementBadges, staticSlugs, trialLicense } from "@/data/catalog";
import { getLocaleContent } from "@/data/content";
import { resolvedHeroReel } from "@/data/hero-reel";
import { extensionIcon, mediaHref } from "@/lib/media";
import { extensionShareImage, pageMetadata, productJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateStaticParams() {
  return staticSlugs(await getPlugins());
}

/**
 * Route bloquante : toute la page dépend du slug, la coquille partagée serait vide.
 * Pages pré-rendues au build (generateStaticParams), la réponse serveur reste rapide.
 */
export const instant = false;

/** Versions affichées dans la section « Nouveautés » (les autres sur /changelog). */
const CHANGELOG_PREVIEW = 3;

export async function generateMetadata({ params }: PageProps<"/[locale]/extensions/[slug]">): Promise<Metadata> {
  const product = await getPlugin((await params).slug);
  if (!product) return {};
  const { seo } = await getLocaleContent(product);
  return pageMetadata({ path: `/extensions/${product.slug}`, title: seo.title, description: seo.description, image: extensionShareImage(product.slug) });
}

/** Page produit immersive (structure-design.md § 3.3). Sections 2, 3, 5 et 6 optionnelles. */
export default async function ProductPage({ params }: PageProps<"/[locale]/extensions/[slug]">) {
  const product = await getPlugin((await params).slug);
  if (!product) notFound();

  const [content, changelog] = await Promise.all([getLocaleContent(product), getChangelog(product)]);
  const t = await getTranslations("Product");
  const cl = await getTranslations("Changelog");
  const c = await getTranslations("Common");
  const locale = await getLocale();

  // Licence par défaut (hero, sous-nav) = la moins chère hors essai ; le CTA final les liste toutes.
  const main = mainLicense(product);
  const paid = paidLicenses(product);
  const trial = trialLicense(product);
  const price = main && formatPrice(main, locale);
  const heroText = !main ? c("buy") : paid.length > 1 && main.price > 0 ? t("buyFromPrice", { price: price! }) : buyLabel(main, c, locale);
  const heroLabel = main ? <PriceText text={heroText} license={main} locale={locale} /> : heroText;
  const lifetime = main?.life_duration_days == null;
  const req = product.requirements;
  const accent = { "--product-accent": product.accent } as CSSProperties;

  const specs = [
    { label: t("spec.fcp"), value: t("spec.fcpValue", { version: req.fcp }) },
    { label: t("spec.macos"), value: t("spec.macosValue", { version: req.macos, name: macosName(req.macos) }).replace("  ", " ") },
    { label: t("spec.processor"), value: t("spec.appleSilicon") },
    ...(req.memoryGb ? [{ label: t("spec.memory"), value: t("spec.memoryValue", { gb: req.memoryGb }) }] : []),
    {
      label: t("spec.license"),
      value:
        paid.length === 1 ? (
          licenseTerms(paid[0], t)
        ) : (
          <ul className="space-y-1">
            {paid.map((l) => (
              <li key={l.paddle_price_id}>
                <PriceText text={t("spec.licenseOption", { name: l.name, price: formatPrice(l, locale), terms: licenseTerms(l, t) })} license={l} locale={locale} />
              </li>
            ))}
          </ul>
        ),
    },
    { label: t("spec.version"), value: product.version.label },
  ];

  // Questions communes à toutes les extensions, ajoutées à la fin de leur FAQ (essai et version tirés de DataAPI).
  const faq = [
    ...content.faq,
    ...(trial
      ? [
          {
            question: t("faqTrial.question"),
            answer: trial.life_duration_days
              ? t("faqTrial.answer", { name: product.name, days: trial.life_duration_days })
              : t("faqTrial.answerNoDays", { name: product.name }),
          },
        ]
      : []),
    { question: t("faqUpdates.question"), answer: t("faqUpdates.answer") },
  ];

  const jsonLd = await productJsonLd({
    name: product.name,
    description: content.seo.description,
    path: `/extensions/${product.slug}`,
    category: "Final Cut Pro extension",
    image: extensionShareImage(product.slug),
    commercial: product,
  });

  return (
    <div style={accent}>
      <JsonLd data={jsonLd} />
      {/* 0. Sous-navigation collante */}
      <ProductSubnav
        name={product.name}
        label={t("subnavLabel")}
        links={[
          { href: "#overview", label: t("overview") },
          { href: "#features", label: t("features") },
          { href: "#faq", label: t("faq") },
          ...(changelog.length > 0 ? [{ href: "#changelog", label: cl("subnav") }] : []),
          { href: "#specs", label: t("specs") },
        ]}
        action={
          <BuyButton priceId={main?.paddle_price_id} size="sm">
            {c("buy")}
          </BuyButton>
        }
      />

      {/* 1. Hero produit */}
      <div id="overview">
        <Hero
          full
          accent={product.accent}
          before={<AppIcon src={extensionIcon(product)} />}
          eyebrow={product.name}
          title={content.heroTitle}
          titleClassName="gradient-text"
          lead={content.summary}
          actions={
            <>
              <BuyButton priceId={main?.paddle_price_id}>{heroLabel}</BuyButton>
              <a href="#demo" className="link-chevron">
                {c("watchDemo")}
              </a>
            </>
          }
          note={lifetime ? c("oneTimeLifetime") : undefined}
          badges={<BadgeList items={[...requirementBadges(req), ...(req.appleSilicon ? ["Apple silicon"] : [])]} />}
          media={
            <Reveal className={product.media?.heroVideo ? "mix-blend-screen" : undefined}>
              {/* Mode screen sur le Reveal : son opacité/transform crée un contexte d'empilement qui isolerait la vidéo du fond */}
              {product.media?.heroVideo ? (
                <LoopVideo src={mediaHref(product.media.heroVideo)} poster={product.media.poster && mediaHref(product.media.poster)} />
              ) : (
                <MediaPlaceholder label="Hero video" />
              )}
            </Reveal>
          }
        />
      </div>

      {/* 2. Bénéfice principal */}
      {content.benefit && (
        <Section tone="dark" id="demo">
          <div className="wrap">
            <Reveal>
              <SectionHeading title={content.benefit.title} lead={content.benefit.text} />
            </Reveal>
            <Reveal className="mt-14">
              {content.benefit.youtube ? (
                <YouTubeVideo id={content.benefit.youtube} title={content.benefit.title} playLabel={c("playVideo")} className="mx-auto max-w-[640px]" />
              ) : (
                <BeforeAfter beforeLabel={c("before")} afterLabel={c("after")} label={c("compare")} sliderLabel={c("comparePosition")} />
              )}
            </Reveal>
            {content.benefit.before && content.benefit.after && (
              <Reveal>
                <BenefitStats items={[content.benefit.before, { ...content.benefit.after, accent: true }]} />
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* 3. Cas d'usage */}
      {content.useCases && content.useCases.length > 0 && (
        <Section tone="subtle">
          <div className="wrap-wide">
            <Reveal>
              <SectionHeading title={t("useCasesTitle")} className="mb-14" />
            </Reveal>
            <Tiles items={content.useCases} />
          </div>
        </Section>
      )}

      {/* 4. Fonctionnalités */}
      <Section id="features">
        <div className="wrap-wide space-y-24">
          {content.features.map(({ media, ...feature }, i) => (
            <FeatureBlock key={feature.title} {...feature} reverse={i % 2 === 1} media={<FeatureVisual media={media} />} />
          ))}
        </div>
      </Section>

      {/* 5. Démonstration détaillée (captures et vidéos à venir) */}
      {content.demo && (
        <Section tone="subtle">
          <div className="wrap-wide">
            <Reveal>
              <SectionHeading title={content.demo.title ?? t("demoTitle")} className="mb-14" />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal className="sm:col-span-2">
                <MediaPlaceholder label="Long demo video" />
              </Reveal>
              <Reveal>
                <MediaPlaceholder label="Capture" />
              </Reveal>
              <Reveal>
                <MediaPlaceholder label="Capture" />
              </Reveal>
            </div>
          </div>
        </Section>
      )}

      {/* 6. Intégration Final Cut Pro */}
      {content.integration && (
        <Section tone="dark" className={product.media?.integrationReel ? "overflow-x-clip" : undefined}>
          <div className="wrap-wide">
            <Reveal>
              <SectionHeading eyebrow={t("integrationEyebrow")} title={content.integration.title} lead={content.integration.text} className="mb-14" />
            </Reveal>
            {product.media?.integrationReel ? (
              <Reveal className="mix-blend-screen">
                {/* Rogné en hauteur (marge de py-12 pour le relief 3D) : le plan ne déborde jamais sur le titre ni les étapes.
                    En largeur, c'est la section qui rogne (overflow-x-clip), au bord de l'écran. */}
                <div className="overflow-y-clip py-12">
                  <HeroReel className="max-sm:scale-125" clips={resolvedHeroReel()} />
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <FcpMockup plugin={{ name: product.name, rows: content.features.slice(0, 4).map((f) => f.eyebrow) }} />
              </Reveal>
            )}
            <Reveal className="wrap mt-20 px-0!">
              <Steps items={content.integration.steps} />
            </Reveal>
          </div>
        </Section>
      )}

      {/* 7. CTA final : toutes les licences, et seul endroit avec le bouton d'essai */}
      <FinalCta
        compactTop
        accent={product.accent}
        before={<AppIcon src={extensionIcon(product)} />}
        title={content.closing?.title ?? t("closingTitle")}
        lead={content.closing?.text ?? content.summary}
        actions={
          <div className="flex w-full flex-col items-center gap-6">
            {paid.length <= 1 && main && (
              <p className="text-[21px] font-semibold tracking-tight">
                <Price license={main} locale={locale} />
                <small className="block text-xs font-normal text-fg-muted">
                  {lifetime ? `${c("oneTimeLifetime")} · ` : ""}
                  {c("vatNote")}
                </small>
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {paid.length === 1 && (
                <BuyButton priceId={paid[0].paddle_price_id}>
                  {paid[0].price > 0 ? c("buyProduct", { name: product.name }) : <PriceText text={buyLabel(paid[0], c, locale)} license={paid[0]} locale={locale} />}
                </BuyButton>
              )}
              {paid.length > 1 &&
                paid.map((l) => (
                  <BuyButton key={l.paddle_price_id} priceId={l.paddle_price_id}>
                    <PriceText text={t("buyLicense", { name: l.name, price: formatPrice(l, locale) })} license={l} locale={locale} />
                  </BuyButton>
                ))}
              {trial && (
                <BuyButton priceId={trial.paddle_price_id} variant="link">
                  {buyLabel(trial, c, locale)}
                </BuyButton>
              )}
            </div>
            {paid.length > 1 && <p className="text-xs text-fg-muted">{c("vatNote")}</p>}
          </div>
        }
      />

      {/* 8. FAQ */}
      {faq.length > 0 && (
        <Section tone="subtle" id="faq">
          <Reveal className="wrap">
            <h2 className="type-h2 mb-10">{t("faqTitle")}</h2>
            <Faq items={faq} />
          </Reveal>
        </Section>
      )}

      {/* 9. Nouveautés : les dernières versions, l'historique complet et les archives sur /changelog */}
      {changelog.length > 0 && (
        <Section id="changelog">
          <Reveal className="wrap">
            <h2 className="type-h2 mb-10">{cl("title")}</h2>
            <Changelog entries={changelog} current={product.version.label} limit={CHANGELOG_PREVIEW} />
            <TextLink href={`/extensions/${product.slug}/changelog`} className="mt-8 inline-block">
              {cl(changelog.length > CHANGELOG_PREVIEW ? "seeAll" : "downloads")}
            </TextLink>
          </Reveal>
        </Section>
      )}

      {/* 10. Spécifications : même fond que les Nouveautés au-dessus, pas de marge haute (sinon double espacement) */}
      <Section id="specs" spacing="none" className={changelog.length > 0 ? "pb-(--section-y)" : "section-y"}>
        <Reveal className="wrap">
          <h2 className="type-h2 mb-10">{t("specsTitle")}</h2>
          <SpecsTable rows={specs} />
        </Reveal>
      </Section>
    </div>
  );
}
