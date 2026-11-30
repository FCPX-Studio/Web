import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import type { NavItem } from "./nav";

/**
 * Header toujours sombre et translucide.
 * Le flou est porté par un calque de fond (et non par le header) : un backdrop-filter sur
 * le header deviendrait le bloc conteneur du menu mobile en position fixed.
 */
export async function Header() {
  const t = await getTranslations("Nav");
  const items: NavItem[] = [
    { href: "/", label: t("home") },
    { href: "/extensions", label: t("extensions") },
    { href: "/assets", label: t("assets") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="surface-dark sticky top-0 z-50 h-(--header-h) bg-transparent">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-white/8 bg-[rgb(8_8_10/0.92)] backdrop-blur-xl backdrop-saturate-[1.8]"
      />
      <nav aria-label={t("main")} className="wrap-wide flex h-full items-center justify-between gap-6">
        <Link href="/" aria-label={t("homeAria")} className="inline-flex items-center">
          <Image
            src="/brand/fcpxstudio-logo-white-400.png"
            alt="FCPX Studio"
            width={400}
            height={159}
            loading="eager"
            className="h-[22px] w-auto"
          />
        </Link>
        <NavLinks items={items} />
        <div className="flex items-center gap-4">
          <LocaleSwitcher label={t("language")} />
          <MobileMenu items={items} label={t("menu")} />
        </div>
      </nav>
    </header>
  );
}
