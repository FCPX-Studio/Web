"use client";

import { useState } from "react";
import Image from "next/image";
import { cx } from "@/lib/cx";

/**
 * Vidéo YouTube sans lecture automatique, en « façade » : seule la miniature est chargée.
 * Le lecteur YouTube (youtube-nocookie, sans cookie avant lecture) n'est inséré qu'au clic,
 * et démarre alors aussitôt. Rien n'est demandé à YouTube tant que le visiteur ne lance pas la vidéo,
 * à part la miniature (i.ytimg.com).
 */
export function YouTubeVideo({ id, title, playLabel, className }: { id: string; title: string; playLabel: string; className?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cx("relative aspect-video overflow-hidden rounded-(--radius-media) bg-black", className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${playLabel} : ${title}`} className="group absolute inset-0 size-full cursor-pointer">
          <Image src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt="" fill sizes="(width >= 45.875rem) 640px, 100vw" className="object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/20 transition-colors group-hover:bg-black/10">
            <span className="grid size-16 place-items-center rounded-full bg-white/90 text-black shadow-lg transition-transform group-hover:scale-105 group-focus-visible:scale-105">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 size-7 fill-current">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
