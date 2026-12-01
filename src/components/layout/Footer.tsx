import Image from "next/image";
import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedPlugins } from "@/data/catalog";
import { CookieSettingsButton } from "./CookieConsent";
import type { NavItem } from "./nav";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** Pied de page : logo et 4 colonnes de liens, puis mentions. */
export async function Footer() {
  const t = await getTranslations("Footer");
  const year = await currentYear();
  const extensions: NavItem[] = (await getFeaturedPlugins()).map((p) => ({ href: `/extensions/${p.slug}`, label: p.name }));

  const columns: { title: string; links: NavItem[] }[] = [
    {
      title: t("extensions"),
      links: [...extensions, { href: "/extensions", label: t("allExtensions") }],
    },
    {
      title: t("assets"),
      links: [
        { href: "/assets?type=title", label: t("titles") },
        { href: "/assets?type=transition", label: t("transitions") },
        { href: "/assets?type=effect", label: t("effects") },
        { href: "/assets?type=lut", label: t("luts") },
        { href: "/assets", label: t("allAssets") },
      ],
    },
    {
      title: t("support"),
      links: [
        { href: "/support#installation", label: t("installation") },
        { href: "/support#activation", label: t("activate") },
        { href: "/support#downloads", label: t("downloads") },
        { href: "/support#faq", label: t("faq") },
      ],
    },
    {
      title: t("company"),
      links: [
        { href: "/contact", label: t("contact") },
        { href: "/legal/notice", label: t("legalNotice") },
        { href: "/legal/terms", label: t("terms") },
        { href: "/legal/privacy", label: t("privacy") },
        { href: "/legal/refunds", label: t("refunds") },
      ],
    },
  ];

  return (
    <footer className="surface-subtle border-t border-border pb-6 pt-12 text-xs text-fg-muted">
      <div className="wrap-wide">
        {/* Logo = 1re colonne de la grille, même espacement que les colonnes de liens (au-dessus sur mobile) */}
        <div className="grid grid-cols-2 gap-8 pb-14 sm:grid-cols-5">
          <Image src="/brand/fcpxstudio-logo-400.png" alt="FCPX Studio" width={400} height={159} className="col-span-2 h-7 w-auto sm:col-span-1" />
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-3 font-semibold text-fg">{col.title}</h2>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-fg hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
                {col.title === t("company") && (
                  <li>
                    <CookieSettingsButton label={t("cookieSettings")} />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-1 pt-5">
          <p>{t("rights", { year })}</p>
          <p>{t("trademark")}</p>
        </div>
      </div>
    </footer>
  );
}
