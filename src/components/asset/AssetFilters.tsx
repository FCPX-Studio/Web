"use client";

import { Suspense, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import type { AssetType } from "@/data/types";

const TYPES: AssetType[] = ["title", "transition", "effect", "lut"];

function parseType(value: string | null): AssetType | null {
  return TYPES.includes(value as AssetType) ? (value as AssetType) : null;
}

function useAssetType() {
  return parseType(useSearchParams().get("type"));
}

type FilterProps = { label: string; allLabel: string; typeLabels: Record<AssetType, string> };

function FiltersView({ active, label, allLabel, typeLabels }: FilterProps & { active: AssetType | null }) {
  const options: { type: AssetType | null; label: string }[] = [{ type: null, label: allLabel }, ...TYPES.map((type) => ({ type, label: typeLabels[type] }))];
  return (
    <nav aria-label={label} className="flex flex-wrap justify-center gap-2">
      {options.map((option) => (
        <Link
          key={option.label}
          href={option.type ? { pathname: "/assets", query: { type: option.type } } : "/assets"}
          scroll={false}
          replace
          aria-current={active === option.type ? "true" : undefined}
          className="filter-pill"
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}

function FiltersFromUrl(props: FilterProps) {
  return <FiltersView {...props} active={useAssetType()} />;
}

/** Pastilles de filtre : de simples liens `?type=…`, donc partageables et utilisables sans JS. */
export function AssetFilters(props: FilterProps) {
  return (
    <Suspense fallback={<FiltersView {...props} active={null} />}>
      <FiltersFromUrl {...props} />
    </Suspense>
  );
}

type GridProps = { items: { type: AssetType; key: string; node: ReactNode }[]; empty: ReactNode; className?: string };

function GridView({ items, empty, className, active }: GridProps & { active: AssetType | null }) {
  const visible = items.filter((item) => !active || item.type === active);
  if (visible.length === 0) return <p className="text-center text-fg-muted">{empty}</p>;
  return (
    <div className={className}>
      {visible.map((item) => (
        <div key={item.key}>{item.node}</div>
      ))}
    </div>
  );
}

function GridFromUrl(props: GridProps) {
  return <GridView {...props} active={useAssetType()} />;
}

/** Grille d'assets filtrée selon `?type=` (les cartes sont rendues côté serveur). */
export function FilteredAssetGrid(props: GridProps) {
  return (
    <Suspense fallback={<GridView {...props} active={null} />}>
      <GridFromUrl {...props} />
    </Suspense>
  );
}
