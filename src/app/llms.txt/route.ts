import { site } from "@/config/site";
import { formatPrice, getAssets, getPlugins, localized, paidLicenses, requirementBadges, trialLicense } from "@/data/catalog";
import { LEGAL_DOCS } from "@/data/legal";
import type { Plugin, ProductLicense } from "@/data/types";
import { baseUrl } from "@/lib/seo";
// Import direct : next-intl ne peut pas résoudre la langue dans un Route Handler.
import en from "../../../messages/en.json";

/**
 * /llms.txt (https://llmstxt.org) : résumé du site pour les assistants IA, en anglais.
 * Généré depuis le catalogue (contenu TS + prix DataAPI), donc toujours à jour ; prérendu
 * comme le sitemap et revalidé avec le cache du catalogue.
 */
export async function GET() {
  const [plugins, assets] = await Promise.all([getPlugins(), getAssets()]);
  const url = (path: string) => `${baseUrl}/en${path}`;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} makes professional extensions and free templates for Final Cut Pro on Mac.`,
    "> Extensions are sold with a license key, with a free trial; templates are free downloads.",
    "",
    "- Platform: Final Cut Pro, Mac only. Requirements are listed on each product page.",
    `- Languages: English (${baseUrl}/en) and French (${baseUrl}/fr).`,
    "- Payments, invoices and taxes are handled by Paddle, the merchant of record.",
    `- Contact: ${site.contactEmail}`,
    "",
    "## Extensions",
    "",
    ...plugins.map((p) => `- [${p.name}](${url(`/extensions/${p.slug}`)}): ${localized(p, "en").summary} ${pluginFacts(p)}`),
    "",
    "## Free templates",
    "",
    ...assets.map((a) => `- [${a.name}](${url(`/assets/${a.slug}`)}): ${localized(a, "en").summary}`),
    "",
    "## Support",
    "",
    `- [Installation, license activation, moving a license to another Mac, downloads and FAQ](${url("/support")})`,
    "- License keys are sent by email right after a purchase or trial. Each license covers a set number of Macs; deactivate it on the old Mac to activate it on a new one.",
    `- [Contact](${url("/contact")})`,
    "",
    "## Optional",
    "",
    ...LEGAL_DOCS.map((doc) => `- [${en.Legal.docs[doc].title}](${url(`/legal/${doc}`)})`),
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}

/** Ex. « Requires Final Cut Pro 12.0+, macOS 26+. Personal License: $39.95 (lifetime, 2 Macs). 7-day free trial. » */
function pluginFacts(plugin: Plugin) {
  const licenses = paidLicenses(plugin).map((l) => `${l.name}: ${formatPrice(l, "en-US")} (${licenseTerms(l)})`);
  const trial = trialLicense(plugin);
  return [
    `Requires ${requirementBadges(plugin.requirements).join(", ")}.`,
    licenses.length ? `${licenses.join("; ")}.` : "",
    trial ? (trial.life_duration_days ? `${trial.life_duration_days}-day free trial.` : "Free trial available.") : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function licenseTerms(license: ProductLicense) {
  const duration = license.life_duration_days ? `${license.life_duration_days} days` : "lifetime";
  const seats = `${license.activation_seats} Mac${license.activation_seats > 1 ? "s" : ""}`;
  return `${duration}, ${seats}`;
}
