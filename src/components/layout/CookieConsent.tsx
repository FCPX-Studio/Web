"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { gaId, getConsent, getSavedConsent, reopenConsent, setConsent, subscribe } from "@/lib/consent";

/** Côté serveur : rien d'affiché (le choix n'est connu que dans le navigateur). */
const serverSnapshot = () => "pending" as const;

/**
 * Bandeau cookies discret + chargement de Google Analytics après acceptation uniquement.
 * Refuser est aussi simple qu'accepter (exigence CNIL). Absent sans NEXT_PUBLIC_GA_ID,
 * et sur la page de commande (CSP sans script tiers, URL contenant le n° de transaction).
 */
export function CookieConsent() {
  const t = useTranslations("Cookies");
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, getConsent, serverSnapshot);
  const saved = useSyncExternalStore(subscribe, getSavedConsent, serverSnapshot);

  if (!gaId || pathname.startsWith("/order/")) return null;

  return (
    <>
      {saved === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
          <Script id="google-analytics">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {choice === null && (
        <div
          role="dialog"
          aria-label={t("label")}
          className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-border bg-card/75 p-4 text-sm text-fg-muted shadow-lg backdrop-blur-xl backdrop-saturate-[1.8] sm:left-auto sm:right-4 sm:bottom-4 sm:max-w-sm"
        >
          <div className="flex gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-subtle/70 text-accent">
              <Icon name="cookie" className="size-9" />
            </div>
            <div>
              <p className="font-semibold text-fg">{t("title")}</p>
              <p className="mt-1">
                {t("text")}{" "}
                <Link href="/legal/privacy" className="text-fg underline">
                  {t("learnMore")}
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-end gap-5">
            <button type="button" onClick={() => setConsent("denied")} className="link-chevron cursor-pointer">
              {t("decline")}
            </button>
            <button type="button" onClick={() => setConsent("granted")} className={buttonClass("primary", "sm")}>
              {t("accept")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Lien du pied de page pour rouvrir le bandeau et changer d'avis. */
export function CookieSettingsButton({ label }: { label: string }) {
  if (!gaId) return null;
  return (
    <button type="button" onClick={reopenConsent} className="hover:text-fg hover:underline">
      {label}
    </button>
  );
}
