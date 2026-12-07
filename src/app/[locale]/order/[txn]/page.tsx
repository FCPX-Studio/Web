import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { OrderClaim, type OrderCatalog } from "@/components/commerce/OrderClaim";
import { downloadHref, fileExtension, getAssets, getPlugins } from "@/data/catalog";
import { extensionIcon } from "@/lib/media";

/**
 * Rendue à la demande : le txn n'est connu qu'à la requête (pas de generateStaticParams), et la
 * page est toujours ouverte par une navigation complète après le checkout (voir lib/paddle.ts).
 */
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Order");
  return { title: t("seoTitle"), robots: { index: false, follow: false } };
}

/** Infos d'affichage de chaque produit du catalogue, par bundle ID (nom, slug, couleur, icône ou cover, lien de téléchargement). */
async function orderCatalog(): Promise<OrderCatalog> {
  const [plugins, assets] = await Promise.all([getPlugins(), getAssets()]);
  const files = (path: string) => ({ extension: fileExtension(path), download: downloadHref(path) });
  return Object.fromEntries([
    ...plugins.map((p) => [
      p.bundleId,
      { name: p.name, href: `/extensions/${p.slug}`, accent: p.accent, icon: extensionIcon(p), ...files(p.version.download_path) },
    ]),
    ...assets.map((a) => [
      a.bundleId,
      { name: a.name, href: `/assets/${a.slug}`, accent: "#30d158", cover: a.cover, ...files(a.version.download_path) },
    ]),
  ]);
}

/**
 * Confirmation de toute commande (payante, essai, gratuite ; extensions et assets).
 * Les clés arrivent côté client depuis EventAPI, pour l'onglet qui détient le secret de claim.
 * Le HTML ne contient aucun secret ; CSP stricte sur cette route (next.config.ts).
 */
export default async function OrderPage({ params }: PageProps<"/[locale]/order/[txn]">) {
  const catalog = await orderCatalog();
  return (
    <section className="surface-subtle section-y min-h-[calc(100svh-var(--header-h))]">
      <div className="wrap text-center">
        <Suspense>
          {params.then(({ txn }) => (
            <OrderClaim txn={txn} catalog={catalog} />
          ))}
        </Suspense>
      </div>
    </section>
  );
}
