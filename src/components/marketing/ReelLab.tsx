"use client";

/**
 * TEMPORAIRE : outil de réglage des keyframes du hero (page /reel-lab, dev uniquement).
 * Les valeurs affichées sont celles du navigateur (repère CSS), à recopier telles quelles dans hero-reel.ts.
 * Comme sur l'accueil, elles valent pour un cadre de REEL_REFERENCE_WIDTH px et sont mises à l'échelle de la fenêtre.
 */
import { useEffect, useRef, useState } from "react";
import type { ReelClip } from "@/data/hero-reel";
import { REEL_PERSPECTIVE, REEL_REFERENCE_WIDTH, ease, lerpPose, poseToTransform, scalePose, type Easing, type Pose } from "@/lib/pose";

type Key = "from" | "to";
type Field = keyof Pose;

const fields: { key: Field; label: string; min: number; max: number; step: number }[] = [
  { key: "x", label: "Position X (px)", min: -800, max: 800, step: 1 },
  { key: "y", label: "Position Y (px)", min: -500, max: 500, step: 1 },
  { key: "z", label: "Position Z (px)", min: -2000, max: 800, step: 1 },
  { key: "rotateX", label: "Rotation X (°)", min: -90, max: 90, step: 0.1 },
  { key: "rotateY", label: "Rotation Y (°)", min: -90, max: 90, step: 0.1 },
  { key: "rotateZ", label: "Rotation Z (°)", min: -45, max: 45, step: 0.1 },
  { key: "scale", label: "Échelle", min: 0.2, max: 2, step: 0.01 },
];
const easings: Easing[] = ["linear", "easeIn", "easeOut", "easeInOut"];

const round = (n: number) => Math.round(n * 100) / 100;
const fmtPose = (p: Pose) =>
  `{ x: ${round(p.x)}, y: ${round(p.y)}, z: ${round(p.z)}, rotateX: ${round(p.rotateX)}, rotateY: ${round(p.rotateY)}, rotateZ: ${round(p.rotateZ)}, scale: ${round(p.scale ?? 1)} }`;

export function ReelLab({ clips }: { clips: ReelClip[] }) {
  const [settings, setSettings] = useState(() =>
    clips.map((c) => ({ from: { scale: 1, ...c.from }, to: { scale: 1, ...c.to }, easing: c.easing ?? "easeInOut" as Easing })),
  );
  const [index, setIndex] = useState(0);
  const [editing, setEditing] = useState<Key>("from");
  const [playing, setPlaying] = useState(false);
  const [perspective, setPerspective] = useState(REEL_PERSPECTIVE);
  const [copied, setCopied] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1); // largeur du cadre / largeur de référence
  const kRef = useRef(k);
  useEffect(() => {
    kRef.current = k;
  }, [k]);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / REEL_REFERENCE_WIDTH || 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const settingsRef = useRef(settings);
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const current = settings[index];
  const editedPose = current[editing];

  // Arrêt : la vidéo est figée sur la première ou la dernière image, selon la keyframe éditée.
  useEffect(() => {
    const v = video.current;
    if (!v || playing) return;
    v.pause();
    const seek = () => {
      v.currentTime = editing === "from" ? 0 : Math.max(0, v.duration - 0.05);
    };
    if (v.readyState >= 1) seek();
    else v.addEventListener("loadedmetadata", seek, { once: true });
  }, [playing, editing, index]);

  // Arrêt : le plan prend la pose de la keyframe éditée.
  useEffect(() => {
    if (!playing && video.current) video.current.style.transform = poseToTransform(scalePose(editedPose, k));
  }, [playing, editedPose, k]);

  // Lecture : animation calculée depuis le temps de la vidéo, en boucle sur le clip.
  useEffect(() => {
    const v = video.current;
    if (!v || !playing) return;
    v.currentTime = 0;
    v.loop = true;
    v.play().catch(() => {});
    let raf = 0;
    const tick = () => {
      const s = settingsRef.current[index];
      if (v.duration > 0) v.style.transform = poseToTransform(scalePose(lerpPose(s.from, s.to, ease(v.currentTime / v.duration, s.easing)), kRef.current));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      v.loop = false;
      v.pause();
    };
  }, [playing, index]);

  const update = (key: Field, value: number) =>
    setSettings((all) => all.map((s, i) => (i === index ? { ...s, [editing]: { ...s[editing], [key]: value } } : s)));

  const code = settings
    .map((s, i) => `// Clip ${i + 1}\nfrom: ${fmtPose(s.from)},\nto: ${fmtPose(s.to)},\neasing: "${s.easing}",`)
    .join("\n\n");

  return (
    <div className="surface-dark min-h-svh">
      <section className="hero-glow overflow-hidden py-10">
        <div className="wrap-wide">
          <div className="mix-blend-screen">
            <div ref={frame} className="hero-reel" style={{ perspective: `${perspective * k}px` }}>
              <video
                key={clips[index].src}
                ref={video}
                src={clips[index].src}
                poster={clips[index].poster}
                muted
                playsInline
                preload="auto"
                data-active=""
              />
            </div>
          </div>
        </div>
      </section>

      <div className="wrap-wide grid gap-10 pb-16 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {clips.map((_, i) => (
              <button key={i} type="button" className="filter-pill" aria-pressed={i === index} onClick={() => setIndex(i)}>
                Clip {i + 1}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["from", "to"] as const).map((k) => (
              <button
                key={k}
                type="button"
                className="filter-pill"
                aria-pressed={!playing && editing === k}
                onClick={() => {
                  setPlaying(false);
                  setEditing(k);
                }}
              >
                {k === "from" ? "Keyframe début" : "Keyframe fin"}
              </button>
            ))}
            <button type="button" className="filter-pill" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "▶ Lire l'animation"}
            </button>
          </div>

          <p className="text-sm text-fg-muted">
            {playing ? "Lecture en boucle du clip avec son animation." : `Édition de la keyframe de ${editing === "from" ? "début" : "fin"} (vidéo figée sur cette image).`}
          </p>

          <div className="space-y-4">
            {fields.map((f) => (
              <label key={f.key} className="grid grid-cols-[9rem_1fr_6rem] items-center gap-3 text-sm">
                <span>{f.label}</span>
                <input
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={editedPose[f.key] ?? 1}
                  disabled={playing}
                  onChange={(e) => update(f.key, Number(e.target.value))}
                />
                <input
                  type="number"
                  step={f.step}
                  value={editedPose[f.key] ?? 1}
                  disabled={playing}
                  onChange={(e) => update(f.key, Number(e.target.value))}
                  className="rounded border border-white/20 bg-transparent px-2 py-1 text-right"
                />
              </label>
            ))}
          </div>

          <label className="grid grid-cols-[9rem_1fr_6rem] items-center gap-3 text-sm">
            <span>Easing</span>
            <select
              value={current.easing}
              onChange={(e) => setSettings((all) => all.map((s, i) => (i === index ? { ...s, easing: e.target.value as Easing } : s)))}
              className="rounded border border-white/20 bg-transparent px-2 py-1"
            >
              {easings.map((e) => (
                <option key={e} value={e} className="text-black">
                  {e}
                </option>
              ))}
            </select>
          </label>

          <label className="grid grid-cols-[9rem_1fr_6rem] items-center gap-3 text-sm">
            <span>Perspective (px), commune</span>
            <input type="range" min={300} max={5000} step={10} value={perspective} onChange={(e) => setPerspective(Number(e.target.value))} />
            <input
              type="number"
              value={perspective}
              onChange={(e) => setPerspective(Number(e.target.value))}
              className="rounded border border-white/20 bg-transparent px-2 py-1 text-right"
            />
          </label>

          <button
            type="button"
            className="filter-pill"
            onClick={() => setSettings((all) => all.map((s, i) => (i === index ? { ...s, [editing]: { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 } } : s)))}
          >
            Remettre la keyframe à zéro
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-fg-muted">Valeurs à me transmettre (perspective : {perspective}px)</p>
            <button
              type="button"
              className="filter-pill"
              onClick={() => {
                navigator.clipboard.writeText(`perspective: ${perspective}px\n\n${code}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? "Copié" : "Copier"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-white/15 p-4 text-xs leading-relaxed">{code}</pre>
        </div>
      </div>
    </div>
  );
}
