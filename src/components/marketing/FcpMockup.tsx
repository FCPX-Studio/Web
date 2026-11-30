import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

type Clip = [left: number, width: number];
export type Track = { kind: "v" | "a" | "t" | "fx"; tall?: boolean; clips: Clip[] };

/** Piste de timeline Final Cut Pro (positions en %). */
export function Timeline({ tracks, ruler, playhead }: { tracks: Track[]; ruler?: boolean; playhead?: boolean }) {
  return (
    <div className="fcp-timeline">
      {ruler && <div className="fcp-ruler" />}
      {tracks.map((track, i) => (
        <div key={i} className={cx("fcp-track", track.kind, track.tall && "tall")}>
          {track.clips.map(([left, width]) => (
            <i key={left} style={{ left: `${left}%`, width: `${width}%` }} />
          ))}
        </div>
      ))}
      {playhead && <div className="fcp-playhead" />}
    </div>
  );
}

const heroTracks: Track[] = [
  { kind: "t", clips: [[12, 14], [58, 10]] },
  { kind: "fx", clips: [[30, 18], [72, 12]] },
  { kind: "v", tall: true, clips: [[1, 22], [23.3, 16], [39.6, 27], [66.9, 20], [87.2, 14]] },
  { kind: "a", clips: [[1, 48], [49.5, 52]] },
  { kind: "a", clips: [[10, 60]] },
];

const pluginTracks: Track[] = [
  { kind: "fx", clips: [[1, 60]] },
  { kind: "v", tall: true, clips: [[1, 15], [16.3, 20], [36.6, 12], [48.9, 12]] },
  { kind: "a", clips: [[1, 60]] },
];

/**
 * Interface Final Cut Pro stylisée (décorative), en attendant les vraies vidéos.
 * `plugin` : affiche un panneau d'Inspecteur avec le nom de l'extension.
 */
export function FcpMockup({ plugin }: { plugin?: { name: string; rows: string[] } }) {
  return (
    <div className="fcp" aria-hidden="true">
      <div className="fcp-bar">
        <span />
        <span />
        <span />
      </div>
      <div className={cx("fcp-top", plugin && "with-plugin")}>
        <div className="fcp-browser">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="fcp-viewer">
          <div className="fcp-frame" />
        </div>
        {plugin && (
          <div className="fcp-plugin">
            <b>{plugin.name}</b>
            {plugin.rows.map((row, i) => (
              <div key={row} className="row">
                {row} <span className="slider" style={{ "--v": `${[62, 30, 80, 100][i % 4]}%` } as CSSProperties} />
              </div>
            ))}
          </div>
        )}
      </div>
      <Timeline ruler playhead tracks={plugin ? pluginTracks : heroTracks} />
    </div>
  );
}
