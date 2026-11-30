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
