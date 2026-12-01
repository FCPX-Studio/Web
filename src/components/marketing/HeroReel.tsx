"use client";

import { useEffect, useRef } from "react";
import type { ReelClip } from "@/data/hero-reel";
import { REEL_PERSPECTIVE, REEL_REFERENCE_WIDTH, ease, lerpPose, poseToTransform, scalePose } from "@/lib/pose";
import { cx } from "@/lib/cx";

/**
 * Vidéos du hero lues à la suite et en boucle (v1 → v2 → … → v1), chacune posée comme un plan
 * dans un espace 3D et animée de sa pose `from` à sa pose `to`.
 *
 * - Enchaînement : les vidéos sont empilées, une seule visible (`data-active`) ; à la fin d'un clip
 *   (`ended`), la suivante, déjà en mémoire tampon, est affichée et lancée.
 * - Animation : calculée à chaque frame depuis `currentTime / duration` de la vidéo active, donc
 *   toujours calée sur l'image (pause, chargement) et remise à zéro quand le clip redémarre.
 * - Échelle : les poses et la perspective sont réglées pour un cadre de REEL_REFERENCE_WIDTH px ;
 *   plus étroit (mobile), translations et perspective sont réduites d'autant (même rendu, en plus petit).
 * - Comme LoopVideo : rien n'est téléchargé avant l'entrée à l'écran, pause hors champ, poster seul
 *   si prefers-reduced-motion, poster conservé si l'autoplay est refusé.
 * Le mode de fusion `screen` est posé par le parent (voir l'accueil).
 */
export function HeroReel({ clips, className }: { clips: ReelClip[]; className?: string }) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const els = videos.current.slice(0, clips.length).filter((v): v is HTMLVideoElement => !!v);
    if (els.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let visible = false;
    let raf = 0;
    let k = 1; // largeur du cadre / largeur de référence
    const frame = els[0].parentElement ?? els[0];

    const pose = (i: number, p: number) => {
      const clip = clips[i];
      els[i].style.transform = poseToTransform(scalePose(lerpPose(clip.from, clip.to, ease(p, clip.easing)), k));
    };

    const rescale = () => {
      k = frame.clientWidth / REEL_REFERENCE_WIDTH || 1;
      frame.style.perspective = `${REEL_PERSPECTIVE * k}px`;
      els.forEach((v, i) => pose(i, i === active && v.duration > 0 ? v.currentTime / v.duration : 0));
    };
    const ro = new ResizeObserver(rescale);

    const tick = () => {
      const v = els[active];
      if (v.duration > 0) pose(active, v.currentTime / v.duration);
      raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      const v = els[active];
      if (visible && !reduce.matches) {
        v.play().catch(() => {});
        raf = requestAnimationFrame(tick);
      } else {
        v.pause();
      }
    };

    const show = (next: number) => {
      const prev = active;
      active = next;
      els[next].currentTime = 0;
      pose(next, 0);
      els[next].dataset.active = "";
      if (prev !== next) {
        delete els[prev].dataset.active;
        els[prev].pause();
        els[prev].currentTime = 0;
        pose(prev, 0);
      }
      sync();
    };

    const onEnded = (e: Event) => {
      if (e.target === els[active]) show((active + 1) % els.length);
    };

    const onReduceChange = () => {
      if (reduce.matches) show(0); // revient au premier clip, figé sur sa pose de départ
      else sync();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // À la première apparition, toutes les vidéos se chargent : la suivante sera prête à temps.
      if (visible && !reduce.matches) for (const v of els) v.preload = "auto";
      sync();
    });

    els.forEach((v) => v.addEventListener("ended", onEnded));
    reduce.addEventListener("change", onReduceChange);
    io.observe(frame);
    ro.observe(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      reduce.removeEventListener("change", onReduceChange);
      els.forEach((v) => v.removeEventListener("ended", onEnded));
    };
  }, [clips]);

  return (
    <div className={cx("hero-reel", className)} aria-hidden="true">
      {clips.map((clip, i) => (
        <video
          key={clip.src}
          ref={(el) => {
            videos.current[i] = el;
          }}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          tabIndex={-1}
          data-active={i === 0 ? "" : undefined}
          style={{ transform: poseToTransform(lerpPose(clip.from, clip.to, 0)) }}
        />
      ))}
    </div>
  );
}
