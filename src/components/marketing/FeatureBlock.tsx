import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Reveal } from "@/components/ui/Reveal";

/** Fonctionnalité : texte + visuel, côtés alternés avec `reverse`. */
export function FeatureBlock({
  eyebrow,
  title,
  text,
  media,
  reverse,
}: {
  eyebrow: string;
  title: string;
  text: string;
  media: ReactNode;
  reverse?: boolean;
}) {
  return (
    <Reveal className={cx("feature-block", reverse && "reverse")}>
      <div className="space-y-4">
        <p className="type-eyebrow">{eyebrow}</p>
        <h3 className="type-h2">{title}</h3>
        <p className="type-lead">{text}</p>
      </div>
      {media}
    </Reveal>
  );
}
