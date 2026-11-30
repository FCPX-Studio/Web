import type { ReactNode } from "react";

/** Tableau de spécifications (libellé / valeur). */
export function SpecsTable({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="border-t border-border">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[240px_1fr] sm:gap-6">
          <dt className="font-semibold">{row.label}</dt>
          <dd className="text-fg-muted">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
