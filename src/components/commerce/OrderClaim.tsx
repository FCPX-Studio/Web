"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import { DownloadPanel } from "@/components/commerce/DownloadPanel";
import { Steps } from "@/components/marketing/Steps";
import { Icon } from "@/components/ui/Icon";
import { CheckBadge } from "@/components/ui/StatusIcons";
import { TextLink } from "@/components/ui/TextLink";
import { claimOrder, readSecret, TXN_PATTERN, type ClaimedItem, type ClaimResult } from "@/lib/claim";

/** Infos d'affichage d'un produit, par bundle ID (catalogue fusionné, côté serveur). `download` : lien direct R2, absent si la version n'a pas de fichier. */
export type OrderCatalog = Record<string, { name: string; href: string; accent: string; icon?: string; cover?: StaticImageData; extension: string; download?: string }>;

type State = { status: "loading" } | { status: "email" } | ClaimResult;

/**
 * Une seule requête par commande et par chargement de page (le double montage du
 * mode strict de React réutilise la même). Les clés ne quittent jamais ce composant :
 * pas d'analytics, pas de log.
 */
const claims = new Map<string, Promise<State>>();

function claim(txn: string): Promise<State> {
  let pending = claims.get(txn);
  if (!pending) {
    const secret = TXN_PATTERN.test(txn) ? readSecret(txn) : undefined;
    // Sans secret (autre appareil, onglet fermé) : message e-mail, sans rien appeler.
    pending = secret ? claimOrder(txn, secret, AbortSignal.timeout(30_000)) : Promise.resolve({ status: "email" } as const);
    claims.set(txn, pending);
  }
  return pending;
}

export function OrderClaim({ txn, catalog }: { txn: string; catalog: OrderCatalog }) {
  const t = useTranslations("Order");
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let active = true;
    claim(txn).then((result) => active && setState(result));
    return () => {
      active = false;
    };
  }, [txn]);

  if (state.status === "loading") {
    return (
      <Header title={t("title")} lead={t("loadingLead")} busy>
        <p className="mx-auto mt-10 size-8 animate-spin rounded-full border-2 border-border border-t-product" aria-hidden="true" />
      </Header>
    );
  }

  if (state.status !== "licenses") {
    const forbidden = state.status === "forbidden";
    return (
      <>
        <Header title={forbidden ? t("forbiddenTitle") : t("title")} lead={t("emailLead")} check={!forbidden} />
        <p className="mt-6 text-sm text-fg-muted">{t("orderNumber", { txn })}</p>
        <Help />
      </>
    );
  }

  return <OrderLicenses items={state.items} catalog={catalog} />;
}

function OrderLicenses({ items, catalog }: { items: ClaimedItem[]; catalog: OrderCatalog }) {
  const t = useTranslations("Order");
  const c = useTranslations("Common");

  // Une carte par produit (plusieurs lignes possibles pour un même produit).
  const products = new Map<string, ClaimedItem[]>();
  for (const item of items) products.set(item.product.bundle_id, [...(products.get(item.product.bundle_id) ?? []), item]);

  const plugins = items.filter((i) => i.product.type === "plugin");
  const hasKeys = plugins.some((i) => i.keys.length > 0);
  const onlyTrials = plugins.length > 0 && plugins.every((i) => i.license.is_trial);
  const firstPlugin = plugins[0] && (catalog[plugins[0].product.bundle_id]?.name ?? plugins[0].product.name);

  const steps = firstPlugin && [
    { title: t("steps.install.title"), text: t("steps.install.text") },
    { title: t("steps.launch.title"), text: t("steps.launch.text", { name: firstPlugin }) },
    onlyTrials ? { title: t("steps.trial.title"), text: t("steps.trial.text") } : { title: t("steps.activate.title"), text: t("steps.activate.text") },
  ];

  return (
    <>
      <Header title={t("title")} lead={hasKeys ? t("keysLead") : t("downloadsLead")} check />

      <div className="mt-12 space-y-6">
        {[...products].map(([bundleId, lines]) => {
          const info = catalog[bundleId];
          const product = lines[0].product;
          const version = product.version && `${c("version")} ${product.version}`;
          // Asset : « Asset · Version 1.0.0 » (pas de licence à afficher).
          const meta = (product.type === "asset" ? [c("asset"), version] : [version, ...new Set(lines.map((l) => l.license.name)), info?.extension])
            .filter(Boolean)
            .join(" · ");
          return (
            <DownloadPanel
              key={bundleId}
              name={info?.name ?? product.name}
              meta={meta}
              href={info?.download}
              downloadLabel={c("download")}
              accent={info?.accent ?? "#30d158"}
              icon={info?.icon}
              cover={info?.cover}
            >
              {product.type !== "asset" && (
                <div className="space-y-3">
                  {lines.map((line) => (
                    <LineStatus key={line.paddle_item_id} item={line} />
                  ))}
                </div>
              )}
              {product.type === "asset" && info && (
                <TextLink href={`${info.href}#install`} className="text-sm">
                  {t("installGuide")}
                </TextLink>
              )}
            </DownloadPanel>
          );
        })}
      </div>

      {steps && (
        <div className="mt-20 text-left">
          <Steps items={steps} />
        </div>
      )}

      <Help />
    </>
  );
}

/** État d'une ligne : clés (extension payante), essai, asset (rien à activer) ou non livrée. */
function LineStatus({ item }: { item: ClaimedItem }) {
  const t = useTranslations("Order");
  const format = useFormatter();

  if (item.product.type === "asset") return null;

  if (item.license.is_trial) {
    const days = item.license.life_duration_days;
    return <Note>{days ? t("trial", { days }) : t("trialNoDays")}</Note>;
  }

  if (item.keys.length === 0) return <Note>{t("notDelivered")}</Note>;

  return (
    <ul className="space-y-2">
      {item.keys.map((key) => (
        <li key={key.item_index} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-fg-muted">
              {item.keys.length > 1 ? t("keyNumbered", { index: key.item_index }) : t("key")} ·{" "}
              {t("seats", { seats: item.license.activation_seats })} ·{" "}
              {key.expires_at ? t("expires", { date: format.dateTime(new Date(key.expires_at), { dateStyle: "long" }) }) : t("lifetime")}
            </p>
            <code className="mt-0.5 block font-mono text-[15px] break-all select-all">{key.license_key}</code>
          </div>
          <CopyButton value={key.license_key} />
        </li>
      ))}
    </ul>
  );
}

function CopyButton({ value }: { value: string }) {
  const t = useTranslations("Order");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers refusé : la clé reste sélectionnable (select-all).
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t("copy")}
      title={t("copy")}
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-fg-muted transition-colors hover:bg-[color-mix(in_srgb,currentColor_8%,transparent)] hover:text-fg"
    >
      <Icon name={copied ? "check" : "copy"} strokeWidth={1.75} className="size-[18px]" />
      {/* Annonce « Copiée » aux lecteurs d'écran */}
      <span className="sr-only" aria-live="polite">
        {copied ? t("copied") : ""}
      </span>
    </button>
  );
}

function Note({ children }: { children: string }) {
  return <p className="rounded-xl bg-[color-mix(in_srgb,currentColor_5%,transparent)] px-4 py-3 text-sm text-fg-muted">{children}</p>;
}

function Header({ title, lead, check, busy, children }: { title: string; lead: string; check?: boolean; busy?: boolean; children?: ReactNode }) {
  return (
    <div aria-busy={busy || undefined}>
      {check && <CheckBadge />}
      <h1 className={check ? "type-h2 mt-6" : "type-h2"}>{title}</h1>
      <p className="type-lead mx-auto mt-4 max-w-[640px]" role="status">
        {lead}
      </p>
      {children}
    </div>
  );
}

function Help() {
  const c = useTranslations("Common");
  return (
    <p className="mt-16 text-fg-muted">
      {c("needHelp")} <TextLink href="/support">{c("visitSupport")}</TextLink>
    </p>
  );
}
