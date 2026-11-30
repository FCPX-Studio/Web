export type NavItem = { href: string; label: string };

/** Lien actif : correspondance exacte pour l'accueil, par préfixe pour les sections. */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
