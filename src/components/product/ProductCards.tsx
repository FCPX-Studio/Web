import { getLocale, getTranslations } from "next-intl/server";
import { formatPrice, localized, mainLicense, paidLicenses } from "@/data/catalog";
import { PriceText } from "@/components/commerce/Price";
import type { Plugin } from "@/data/types";
import { extensionIcon } from "@/lib/media";
import type { Locale } from "@/i18n/routing";
import { ProductCard, ProductGrid } from "./ProductCard";

/** Grille de cartes produit branchée sur le catalogue, deux par ligne. */
export async function ProductCards({ products }: { products: Plugin[] }) {
  const locale = (await getLocale()) as Locale;
  const c = await getTranslations("Common");

  return (
    <ProductGrid>
      {products.map((p) => {
        const content = localized(p, locale);
        const main = mainLicense(p);
        const price = main && formatPrice(main, locale);
        return (
          <ProductCard
            key={p.slug}
            href={`/extensions/${p.slug}`}
            name={p.name}
            tagline={content.tagline}
            description={content.summary}
            price={main && price && <PriceText text={paidLicenses(p).length > 1 ? c("fromPrice", { price }) : price} license={main} locale={locale} />}
            accent={p.accent}
            icon={extensionIcon(p)}
            banner={p.banner}
            learnMoreLabel={c("learnMore")}
          />
        );
      })}
    </ProductGrid>
  );
}
