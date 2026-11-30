import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Bandeau de renvoi (catalogue extensions ↔ assets). */
export function Crosslink({ title, text, action, className }: { title: string; text: string; action: ReactNode; className?: string }) {
  return (
    <div className={cx("flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[var(--radius-card)] bg-card p-8", className)}>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-fg-muted">{text}</p>
      </div>
      {action}
    </div>
  );
}
