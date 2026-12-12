/**
 * URL d'un média du site. Les chemins relatifs (ex. "depth_studio_hero.mp4") sont servis
 * depuis le bucket R2 des médias (NEXT_PUBLIC_MEDIA_URL) ; les chemins absolus ("/media/…",
 * dans /public) et les URLs complètes sont renvoyés tels quels.
 */
export function mediaHref(path: string) {
  if (path.startsWith("/") || /^https?:\/\//.test(path)) return path;
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${process.env.NEXT_PUBLIC_MEDIA_URL ?? ""}/${encoded}`;
}

/** Icône d'application d'une extension : même nom et même dossier pour toutes (dans /public). */
export function extensionIconSrc(slug: string) {
  return `/media/extensions/${slug}/app-icon.webp`;
}

/** Icône d'une extension si elle est fournie (`icon: true`), sinon undefined (icône provisoire). */
export function extensionIcon(plugin: { slug: string; icon?: boolean }) {
  return plugin.icon ? extensionIconSrc(plugin.slug) : undefined;
}

/** Côté en pixels de l'icône servie aux emails (affichée à 40 px : nette sur écran retina). */
export const EMAIL_ICON_SIZE = 128;

/** Nom de fichier de l'icône d'une extension pour les emails : /email/icons/<bundleId>.png. */
export function emailIconFile(bundleId: string) {
  return `${bundleId}.png`;
}

/**
 * Icône (webp de /public) correspondant à un fichier /email/icons/<bundleId>.png, ou undefined si le bundle ID
 * est inconnu ou si l'extension n'a pas d'icône. EmailTalker construit l'URL depuis Product.bundle_id.
 */
export function emailIconSource(file: string, plugins: { bundleId: string; slug: string; icon?: boolean }[]) {
  if (!file.endsWith(".png")) return undefined;
  const bundleId = file.slice(0, -".png".length);
  const plugin = plugins.find((p) => p.bundleId === bundleId);
  return plugin ? extensionIcon(plugin) : undefined;
}
