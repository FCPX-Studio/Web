"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** EN · FR : la langue courante est mise en avant, l'autre conserve la page courante. */
export function LocaleSwitcher({ label }: { label: string }) {
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={label} className="flex items-center gap-2 text-[13px]">
      {routing.locales.map((locale) =>
        locale === current ? (
          <span key={locale} aria-current="true" className="font-medium">
            {locale.toUpperCase()}
          </span>
        ) : (
          <Link key={locale} href={pathname} locale={locale} hrefLang={locale} className="opacity-60 transition-opacity hover:opacity-100">
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </div>
  );
}
