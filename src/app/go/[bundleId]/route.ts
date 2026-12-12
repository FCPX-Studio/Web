import { getPluginEntries } from "@/data/catalog";

/**
 * /go/<bundleId> : redirige vers la page d'une extension, depuis son bundle ID. Les emails d'EmailTalker
 * (essai terminé) n'ont que le bundle ID du produit, le slug n'existe que sur le site.
 * La query (utm_…) est conservée. Hors du proxy next-intl (le bundle ID contient des points) : la page
 * sans préfixe de langue y passe ensuite et redirige vers /en ou /fr (Accept-Language).
 * 404 pour un bundle ID inconnu.
 */
export async function GET(request: Request, { params }: RouteContext<"/go/[bundleId]">) {
  const { bundleId } = await params;
  const plugin = getPluginEntries().find((p) => p.bundleId === bundleId);
  if (!plugin) return new Response("Not found", { status: 404 });

  const { search } = new URL(request.url);
  return new Response(null, {
    status: 302,
    headers: { Location: `/extensions/${encodeURIComponent(plugin.slug)}${search}` },
  });
}
