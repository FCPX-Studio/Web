import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { AssetPreview } from "@/components/asset/AssetCards";
import { AssetItems } from "@/components/asset/AssetItems";
import { BuyButton } from "@/components/commerce/BuyButton";
import { buyLabel } from "@/components/commerce/labels";
import { PriceText } from "@/components/commerce/Price";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { SpecsTable } from "@/components/marketing/SpecsTable";
import { Steps } from "@/components/marketing/Steps";
import { ProductCards } from "@/components/product/ProductCards";
import { BadgeList } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { getAsset, getAssets, getFeaturedPlugins, localizedSize, mainLicense, requirementBadges, staticSlugs } from "@/data/catalog";
import type { Locale } from "@/i18n/routing";
import { getLocaleContent } from "@/data/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, productJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return staticSlugs(await getAssets());
}

/**
 * Route bloquante : toute la page dépend du slug, la coquille partagée serait vide.
 * Pages pré-rendues au build (generateStaticParams), la réponse serveur reste rapide.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/assets/[slug]">): Promise<Metadata> {
  const asset = await getAsset((await params).slug);
  if (!asset) return {};
  const { seo } = await getLocaleContent(asset);
  return pageMetadata({ path: `/assets/${asset.slug}`, title: seo.title, description: seo.description, image: asset.cover });
}

/** Page asset simple (structure-design.md § 3.3 bis) : couverture, contenu, installation, détails, passerelle. */
export default async function AssetPage({ params }: PageProps<"/[locale]/assets/[slug]">) {
  const asset = await getAsset((await params).slug);
  if (!asset) notFound();

  const content = await getLocaleContent(asset);
  const t = await getTranslations("Asset");
  const a = await getTranslations("Assets");
  const c = await getTranslations("Common");

  const { install } = asset;
  const installSteps = [0, 1].map((i) => ({
    title: t(`install.${install.kind}.${i}.title`),
    text: t(`install.${install.kind}.${i}.text`, {
      name: install.kind === "installer" ? (install.category ?? asset.name) : asset.name,
      browser: install.kind === "installer" ? t(`browser.${install.browser}`) : "",
    }),
  }));
  const steps = [{ title: t("download.title"), text: t("download.text") }, ...installSteps];
  const count = a(`count.${asset.unit}`, { count: asset.itemCount });
  const locale = (await getLocale()) as Locale;
  const size = localizedSize(asset.version.download_size, locale);
  // Un asset est un produit Paddle à prix 0 : même checkout que les extensions (collecte l'e-mail).
  const license = mainLicense(asset);
  const featuredPlugins = await getFeaturedPlugins(2);

  const resolutions = asset.resolutions.join(" & ");
  const sounds = asset.sounds ? t("soundsCount", { count: asset.sounds }) : null;
  const meta = [count, sounds, resolutions, size, `${c("version")} ${asset.version.label}`].filter((item): item is string => Boolean(item));
  const hasPreviews = asset.items.some((item) => item.preview || item.previews?.length);

  const jsonLd = await productJsonLd({
    name: asset.name,
    description: content.seo.description,
    path: `/assets/${asset.slug}`,
    category: "Final Cut Pro template",
    image: asset.cover,
    commercial: asset,
  });

  return (
    <div style={{ "--product-accent": "#30d158" } as CSSProperties}>
      <JsonLd data={jsonLd} />
      {/* 1. Hero : couverture + téléchargement */}
      <section className="surface-dark">
        <div className="wrap-wide asset-hero grid items-center gap-10 pt-14 pb-24 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <AssetPreview asset={asset} playing sizes="(min-width: 1068px) 720px, 100vw" />
          </Reveal>
          <Reveal className="space-y-4">
            <p className="type-eyebrow">{t("eyebrow", { type: a(`types.${asset.type}`) })}</p>
            <h1 className="type-h2">{asset.name}</h1>
            <p className="type-lead">{content.summary}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-fg-muted">
              {meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-3">
              <BuyButton priceId={license?.paddle_price_id}>{license && license.price > 0 ? <PriceText text={buyLabel(license, c, locale)} license={license} locale={locale} /> : c("download")}</BuyButton>
              <a href="#included" className="link-chevron">
                {t("seeIncluded")}
              </a>
            </div>
            <div className="pt-2">
              <BadgeList align="start" items={[...requirementBadges(asset.requirements), t("noLicense")]} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Contenu du pack */}
      <Section id="included">
        <div className="wrap-wide">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="type-h2">{t("includedTitle")}</h2>
            {!hasPreviews && <p className="hidden text-fg-muted [@media(hover:hover)]:block">{t("hoverHint")}</p>}
          </Reveal>
          <AssetItems asset={asset} />
          {/* Effets sonores fournis */}
          {asset.sounds && content.sounds && (
            <Reveal className="mt-16">
              <div className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-card p-8 sm:flex-row sm:items-center sm:gap-8 sm:p-10">
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-product/12 text-product">
                  <Icon name="speaker" className="size-8" />
                </span>
                <div className="flex-1">
                  <h2 className="text-[24px] font-semibold tracking-tight">{t("soundsTitle")}</h2>
                  <p className="mt-1.5 max-w-2xl text-fg-muted">{content.sounds}</p>
                </div>
                <p className="text-[40px] leading-none font-semibold tracking-tight tabular-nums sm:text-right">
                  {asset.sounds}
                  <span className="mt-1.5 block text-sm font-normal tracking-normal text-fg-muted">{t("soundsUnit", { count: asset.sounds })}</span>
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </Section>

      {/* 3. Installation */}
      <Section tone="subtle" id="install">
        <div className="wrap">
          <Reveal>
            <SectionHeading title={t("installTitle")} className="mb-14" />
          </Reveal>
          <Reveal>
            <Steps items={steps} />
          </Reveal>
        </div>
      </Section>

      {/* 4. Détails */}
      <Section>
        <Reveal className="wrap">
          <h2 className="type-h2 mb-10">{t("detailsTitle")}</h2>
          <SpecsTable
            rows={[
              { label: "Final Cut Pro", value: `${asset.requirements.fcp}+` },
              { label: t("resolution"), value: resolutions },
              ...(size ? [{ label: t("size"), value: size }] : []),
              { label: t("installation"), value: t("installationValue") },
              { label: t("license"), value: t("licenseValue") },
            ]}
          />
        </Reveal>
      </Section>

      {/* 5. Passerelle vers les extensions */}
      <Section tone="subtle">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading eyebrow={<span className="text-fg-muted">{t("moreEyebrow")}</span>} title={t("moreTitle")} className="mb-12" />
          </Reveal>
          <ProductCards products={featuredPlugins} />
        </div>
      </Section>
    </div>
  );
}
