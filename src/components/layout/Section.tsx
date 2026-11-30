import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";

type Tone = "light" | "subtle" | "dark";
type Spacing = "default" | "compact" | "none";

const tones: Record<Tone, string> = { light: "", subtle: "surface-subtle", dark: "surface-dark" };
const spacings: Record<Spacing, string> = { default: "section-y", compact: "py-16", none: "" };

/** Section pleine largeur : ton (clair / gris / sombre) et rythme vertical du design system. */
export function Section({
  tone = "light",
  spacing = "default",
  id,
  className,
  style,
  children,
}: {
  tone?: Tone;
  spacing?: Spacing;
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx(tones[tone], spacings[spacing], className)} style={style}>
      {children}
    </section>
  );
}
