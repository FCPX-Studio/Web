/** Pose d'un plan 2D dans l'espace 3D : translations en px, rotations en degrés. */
export type Pose = {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale?: number;
};

export type Easing = "linear" | "easeIn" | "easeOut" | "easeInOut";

/** Courbe d'interpolation, t entre 0 et 1 (borné). */
export function ease(t: number, kind: Easing = "easeInOut") {
  const p = Math.min(1, Math.max(0, t));
  switch (kind) {
    case "linear":
      return p;
    case "easeIn":
      return p * p * p;
    case "easeOut":
      return 1 - (1 - p) ** 3;
    case "easeInOut":
      return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
  }
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Pose intermédiaire entre deux keyframes (p entre 0 et 1, déjà « easé »). */
export function lerpPose(from: Pose, to: Pose, p: number): Pose {
  return {
    x: lerp(from.x, to.x, p),
    y: lerp(from.y, to.y, p),
    z: lerp(from.z, to.z, p),
    rotateX: lerp(from.rotateX, to.rotateX, p),
    rotateY: lerp(from.rotateY, to.rotateY, p),
    rotateZ: lerp(from.rotateZ, to.rotateZ, p),
    scale: lerp(from.scale ?? 1, to.scale ?? 1, p),
  };
}

/**
 * Largeur du cadre (px) pour laquelle les poses et la perspective sont réglées. Plus étroit (mobile),
 * les translations et la perspective sont réduites dans la même proportion : le rendu est identique, en plus petit.
 */
export const REEL_REFERENCE_WIDTH = 1280;
export const REEL_PERSPECTIVE = 1600;

/** Pose avec translations multipliées par `k` (rotations et échelle inchangées). */
export function scalePose(pose: Pose, k: number): Pose {
  return { ...pose, x: pose.x * k, y: pose.y * k, z: pose.z * k };
}

/** Valeur CSS `transform` d'une pose. */
export function poseToTransform(pose: Pose) {
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return (
    `translate3d(${r(pose.x)}px, ${r(pose.y)}px, ${r(pose.z)}px) ` +
    `rotateX(${r(pose.rotateX)}deg) rotateY(${r(pose.rotateY)}deg) rotateZ(${r(pose.rotateZ)}deg) ` +
    `scale(${r(pose.scale ?? 1)})`
  );
}
