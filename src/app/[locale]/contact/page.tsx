import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Hero } from "@/components/marketing/Hero";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact");
  return pageMetadata({ path: "/contact", title: t("seoTitle"), description: t("seoDescription") });
}

/** Contact : adresse e-mail (mailto), sans formulaire ni backend. */
export default async function ContactPage() {
  const t = await getTranslations("Contact");
  const c = await getTranslations("Common");

  return (
    <>
      <Hero
        eyebrow={t("eyebrow")}
        eyebrowMuted
        title={t("title")}
        lead={t("lead")}
        actions={
          <a
            href={`mailto:${site.contactEmail}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary")}
          >
            <Icon name="mail" className="size-5" />
            {site.contactEmail}
          </a>
        }
        note={t("responseTime")}
      />

      <Section tone="subtle">
        <div className="wrap grid gap-6 sm:grid-cols-2">
          <Reveal className="rounded-[var(--radius-card)] bg-card p-8">
            <h2 className="mb-2 text-[21px] font-semibold tracking-tight">{t("supportTitle")}</h2>
            <p className="mb-4 text-fg-muted">{t("supportText")}</p>
            <TextLink href="/support">{c("visitSupport")}</TextLink>
          </Reveal>
          <Reveal className="rounded-[var(--radius-card)] bg-card p-8">
            <h2 className="mb-2 text-[21px] font-semibold tracking-tight">{t("paddleTitle")}</h2>
            <p className="mb-4 text-fg-muted">{t("paddleText")}</p>
            <a href={site.paddleBuyerSupportUrl} target="_blank" rel="noopener noreferrer" className="link-chevron">
              {t("paddleLink")}
            </a>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
