import { getTranslations } from "next-intl/server";
import { Hero } from "@/components/marketing/Hero";
import { Button } from "@/components/ui/Button";

/** 404 localisée (déclenchée par notFound() dans les pages). */
export default async function NotFound() {
  const t = await getTranslations("NotFound");
  const c = await getTranslations("Common");
  return <Hero full title={t("title")} lead={t("lead")} actions={<Button href="/">{c("backHome")}</Button>} />;
}
