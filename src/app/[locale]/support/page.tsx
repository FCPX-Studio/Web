import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Faq } from "@/components/marketing/Faq";
import { Hero } from "@/components/marketing/Hero";
import { Steps } from "@/components/marketing/Steps";
import { buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AppIcon } from "@/components/ui/StatusIcons";
import { extensionIcon } from "@/lib/media";
import { site } from "@/config/site";
import { getPlugins, localizedSize, versionHref } from "@/data/catalog";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Support");
  return pageMetadata({ path: "/support", title: t("seoTitle"), description: t("seoDescription") });
}

/** Support : installation, activation, transfert, téléchargements, FAQ (ancres utilisées par le footer). */
export default async function SupportPage() {
  const t = await getTranslations("Support");
  const c = await getTranslations("Common");
  const locale = (await getLocale()) as Locale;
  const plugins = await getPlugins();
  const anchors = ["installation", "activation", "transfer", "downloads", "faq"] as const;

  return (
    <>
      <Hero
        eyebrow={t("eyebrow")}
        eyebrowMuted
        title={t("title")}
        lead={t("lead")}
        actions={
          <nav aria-label={t("eyebrow")} className="flex flex-wrap justify-center gap-2">
            {anchors.map((id) => (
              <a key={id} href={`#${id}`} className="filter-pill">
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
        }
      />

      <Section id="installation">
        <Reveal className="wrap">
          <h2 className="type-h2 mb-12">{t("installationTitle")}</h2>
          <Steps items={t.raw("installationSteps")} />
        </Reveal>
      </Section>

      <Section tone="subtle" id="activation">
        <Reveal className="wrap max-w-[calc(680px+2*var(--gutter))]">
          <h2 className="type-h2 mb-6">{t("activationTitle")}</h2>
          <p className="type-lead">{t("activationText")}</p>
          <h2 id="transfer" className="type-h3 mt-16 mb-4">
            {t("transferTitle")}
          </h2>
          <p className="text-fg-muted">{t("transferText")}</p>
        </Reveal>
      </Section>

      <Section id="downloads">
        <div className="wrap">
          <Reveal>
            <h2 className="type-h2">{t("downloadsTitle")}</h2>
            <p className="type-lead mt-4 mb-10">{t("downloadsLead")}</p>
          </Reveal>
          <Reveal>
            <ul className="border-t border-border">
              {plugins.map((p) => {
                const size = localizedSize(p.version.download_size, locale);
                const href = versionHref(p.version);
                return (
                <li key={p.slug} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-border py-5">
                  <AppIcon src={extensionIcon(p)} accent={p.accent} className="size-11 rounded-xl" />
                  <div className="mr-auto">
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-sm text-fg-muted">
                      {c("version")} {p.version.label}
                      {size && ` · ${size}`}
                    </p>
                  </div>
                  {href && (
                    <a href={href} className={buttonClass("secondary", "sm")}>
                      {c("download")}
                    </a>
                  )}
                </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="subtle" id="faq">
        <Reveal className="wrap">
          <h2 className="type-h2 mb-10">{t("faqTitle")}</h2>
          <Faq items={t.raw("faq")} />
        </Reveal>
      </Section>

      <Section>
        <Reveal className="wrap text-center">
          <h2 className="type-h2">{t("contactTitle")}</h2>
          <p className="type-lead mt-4">{t("contactText")}</p>
          <a href={`mailto:${site.contactEmail}`} className={buttonClass("primary", "md", "mt-8")}>
            {site.contactEmail}
          </a>
        </Reveal>
      </Section>
    </>
  );
}
