import type { ReactNode } from "react";

/**
 * Sous-navigation collante des pages produit : nom, ancres, bouton d'achat.
 * Sur mobile, seuls le nom et le bouton restent visibles.
 */
export function ProductSubnav({
  name,
  label,
  links,
  action,
}: {
  name: string;
  label: string;
  links: { href: string; label: string }[];
  action: ReactNode;
}) {
  return (
    <div className="surface-dark sticky top-(--header-h) z-40 h-[52px] bg-transparent">
      <div aria-hidden="true" className="absolute inset-0 -z-10 border-b border-white/8 bg-[rgb(20_20_22/0.92)] backdrop-blur-xl backdrop-saturate-[1.8]" />
      <div className="wrap-wide flex h-full items-center justify-between gap-4">
        <span className="text-[19px] font-semibold tracking-tight">{name}</span>
        <div className="flex items-center gap-6 text-xs">
          <nav aria-label={label} className="hidden gap-6 sm:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="opacity-80 transition-opacity hover:opacity-100">
                {link.label}
              </a>
            ))}
          </nav>
          {action}
        </div>
      </div>
    </div>
  );
}
