import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Pastille de compatibilité (FCP, macOS…). Contour clair sur les surfaces sombres. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm text-fg-muted in-[.surface-dark]:border-white/40 in-[.surface-dark]:text-[#e8e8ed]">
      {children}
    </span>
  );
}

export function BadgeList({ items, align = "center" }: { items: string[]; align?: "center" | "start" }) {
  return (
    <div className={cx("flex flex-wrap gap-2", align === "center" ? "justify-center" : "justify-start")}>
      {items.map((item) => (
        <Badge key={item}>{item}</Badge>
      ))}
    </div>
  );
}

/** Pastille verte « Gratuit » des assets. */
export function TagFree({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-[rgb(52_199_89/0.14)] px-2.5 py-0.5 text-xs font-semibold text-[#1e8e3e] in-[.surface-dark]:text-[#30d158]">
      {children}
    </span>
  );
}
