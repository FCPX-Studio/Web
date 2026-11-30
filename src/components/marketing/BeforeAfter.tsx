"use client";

import { useState, type CSSProperties } from "react";
import { Timeline, type Track } from "./FcpMockup";

const beforeTracks: Track[] = [
  { kind: "v", tall: true, clips: [[0, 6], [7, 3], [12, 9], [22, 4], [28, 7], [36, 2], [40, 11], [53, 5], [60, 8], [70, 3], [75, 9], [86, 6], [94, 5]] },
  { kind: "a", clips: [[0, 20], [22, 14], [40, 30], [75, 24]] },
  { kind: "a", clips: [[5, 12], [44, 9]] },
];
const afterTracks: Track[] = [
  { kind: "fx", clips: [[0, 58]] },
  { kind: "v", tall: true, clips: [[0, 15], [15.3, 20], [35.6, 12], [47.9, 10]] },
  { kind: "a", clips: [[0, 58]] },
];

/** Comparaison avant / après déplaçable (curseur natif, accessible au clavier). */
export function BeforeAfter({
  beforeLabel,
  afterLabel,
  label,
  sliderLabel,
}: {
  beforeLabel: string;
  afterLabel: string;
  label: string;
  sliderLabel: string;
}) {
  const [pos, setPos] = useState(62);
  return (
    <div role="group" aria-label={label} className="ba" style={{ "--pos": `${pos}%` } as CSSProperties}>
      <div className="ba-pane before">
        <span className="ba-label">{beforeLabel}</span>
        <Timeline tracks={beforeTracks} />
      </div>
      <div className="ba-pane after">
        <span className="ba-label">{afterLabel}</span>
        <Timeline tracks={afterTracks} />
      </div>
      <div className="ba-handle" aria-hidden="true" />
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={sliderLabel} />
    </div>
  );
}

/** Chiffres avant / après sous la comparaison. */
export function BenefitStats({ items }: { items: { value: string; label: string; accent?: boolean }[] }) {
  return (
    <div className="mt-8 flex justify-center gap-12">
      {items.map((item) => (
        <div key={item.label}>
          <b className={item.accent ? "block text-[40px] leading-tight font-semibold tracking-tight text-product" : "block text-[40px] leading-tight font-semibold tracking-tight"}>
            {item.value}
          </b>
          <span className="text-sm text-fg-muted">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
