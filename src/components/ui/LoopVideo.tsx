"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";

/**
 * Vidéo en boucle, muette et sans aucun contrôle (hero, fonctionnalités).
 * Elle ne joue que lorsqu'elle est à l'écran : rien n'est téléchargé avant (preload="none",
 * le poster s'affiche), et elle se met en pause hors champ. Si l'utilisateur a demandé moins
 * d'animations (prefers-reduced-motion), seul le poster est affiché. Si le navigateur refuse
 * l'autoplay (mode économie d'énergie iOS…), le poster reste en place.
 */
export function LoopVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !reduce.matches) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(video);
    reduce.addEventListener("change", sync);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cx("pointer-events-none block aspect-video w-full rounded-(--radius-media) object-cover", className)}
    />
  );
}
