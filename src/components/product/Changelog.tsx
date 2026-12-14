import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/ui/Button";
import { changeLines, localizedSize, versionHref } from "@/data/catalog";
import type { ChangelogEntry } from "@/data/types";

/**
 * Historique des versions d'une extension : label, date et notes (une puce par ligne).
 * `downloads` : un bouton par version dont DataAPI donne le fichier (anciennes archives, toujours en ligne).
 * `current` : label de la version courante, marquée « Latest ».
 */
export async function Changelog({
  entries,
  current,
  limit,
  downloads = false,
}: {
  entries: ChangelogEntry[];
  current?: string;
  limit?: number;
  downloads?: boolean;
}) {
  const t = await getTranslations("Changelog");
  const c = await getTranslations("Common");
  const format = await getFormatter();
  const locale = await getLocale();

  return (
    <ol className="border-t border-border">
      {entries.slice(0, limit).map((entry) => {
        const lines = changeLines(entry.description);
        const size = localizedSize(entry.download_size, locale);
        const href = versionHref(entry);
        return (
          <li key={entry.label} className="flex flex-wrap items-start gap-x-8 gap-y-3 border-b border-border py-6">
            <div className="mr-auto min-w-0 flex-1 basis-80">
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[21px] font-semibold tracking-tight">
                {t("version", { label: entry.label })}
                {entry.label === current && (
                  <span className="rounded-full bg-product/15 px-2.5 py-0.5 text-xs font-semibold text-product">
                    {t("latest")}
                  </span>
                )}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">
                <time dateTime={entry.release_date}>{format.dateTime(new Date(entry.release_date), { dateStyle: "long" })}</time>
              </p>
              {lines.length > 0 && (
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-fg-muted marker:text-fg-muted/60">
                  {lines.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
            {downloads && href && (
              <a href={href} className={buttonClass("secondary", "sm")}>
                {c("download")}
                {size && <span className="text-fg-muted">{size}</span>}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
