import { mediaHref } from "@/lib/media";
import type { Easing, Pose } from "@/lib/pose";

/**
 * Clip du hero de l'accueil : vidéo 2560×1186 lue à la suite des autres, en boucle.
 * Le plan vidéo est animé de `from` (première image) à `to` (dernière image) ; la durée vient de la vidéo.
 * Unités : x, y, z en px (z négatif = s'éloigne), rotations en degrés, scale facultatif (1 par défaut).
 */
export type ReelClip = {
  /** Chemin sur le bucket R2 (résolu par `mediaHref`). */
  src: string;
  /** Image d'attente (premier clip : affichée seule si les animations sont réduites). */
  poster?: string;
  from: Pose;
  to: Pose;
  easing?: Easing;
};

/** Poses réglées sur /reel-lab (valeurs CSS). Posters : première image de chaque vidéo (public/media/home). */
export const heroReel: ReelClip[] = [
  {
    src: "Home/Banner/Home banner 1.mp4",
    poster: "/media/home/banner-1-poster.webp",
    from: { x: 0, y: -80, z: -15, rotateX: 32.3, rotateY: -23.2, rotateZ: 16.5 },
    to: { x: 0, y: -22, z: 36, rotateX: 16.8, rotateY: 2.9, rotateZ: -0.8 },
    easing: "linear",
  },
  {
    src: "Home/Banner/Home banner 2.mp4",
    poster: "/media/home/banner-2-poster.webp",
    from: { x: 0, y: 42, z: 800, rotateX: 73.2, rotateY: 5.6, rotateZ: -20 },
    to: { x: 0, y: -107, z: -183, rotateX: 23.7, rotateY: 3.1, rotateZ: -2.3 },
    easing: "linear",
  },
  {
    src: "Home/Banner/Home banner 3.mp4",
    poster: "/media/home/banner-3-poster.webp",
    from: { x: 0, y: -41, z: -120, rotateX: 10, rotateY: -12.5, rotateZ: 1.7 },
    to: { x: 0, y: -28, z: -228, rotateX: 26.2, rotateY: 17.7, rotateZ: -9.3 },
    easing: "linear",
  },
];

/** Clips avec URLs résolues (bucket R2 / public), prêts pour HeroReel. */
export function resolvedHeroReel(): ReelClip[] {
  return heroReel.map((clip) => ({ ...clip, src: mediaHref(clip.src), poster: clip.poster && mediaHref(clip.poster) }));
}
