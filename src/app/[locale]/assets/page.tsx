import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { assetGridClass } from "@/components/asset/AssetCard";
import { CatalogAssetCard } from "@/components/asset/AssetCards";
import { AssetFilters, FilteredAssetGrid } from "@/components/asset/AssetFilters";
import { Crosslink } from "@/components/marketing/Crosslink";
import { Hero } from "@/components/marketing/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { getAssets } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("AssetsPage");
  return pageMetadata({ path: "/assets", title: t("seoTitle"), description: t("seoDescription") });
}

/** Catalogue des assets gratuits, filtrable par type (?type=title|transition|effect). */
export default async function AssetsPage() {
  const t = await getTranslations("AssetsPage");
  const a = await getTranslations("Assets");
  const c = await getTranslations("Common");

  return (
    <>
      <div style={{ "--product-accent": "#30d158" } as CSSProperties}>
        <Hero
          accent="#30d158"
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          actions={
            <AssetFilters
              label={t("filterLabel")}
              allLabel={t("all")}
              typeLabels={{
                title: a("types.title"),
                transition: a("types.transition"),
                effect: a("types.effect"),
                lut: a("types.lut"),
              }}
            />
          }
        />
      </div>

      <Section tone="subtle" className="pt-16!">
        <div className="wrap-wide space-y-24">
          <FilteredAssetGrid
            className={assetGridClass}
            empty={t("empty")}
            items={(await getAssets()).map((asset) => ({ key: asset.slug, type: asset.type, node: <CatalogAssetCard asset={asset} /> }))}
          />
          <Reveal>
            <Crosslink title={t("crosslinkTitle")} text={t("crosslinkText")} action={<TextLink href="/extensions">{c("exploreExtensions")}</TextLink>} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
