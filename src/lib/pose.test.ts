import { describe, expect, it } from "vitest";
import { ease, lerpPose, poseToTransform, scalePose, type Pose } from "./pose";

const a: Pose = { x: 0, y: 0, z: -200, rotateX: 10, rotateY: -20, rotateZ: 0 };
const b: Pose = { x: 100, y: -50, z: 0, rotateX: 0, rotateY: 20, rotateZ: 4, scale: 1.2 };

describe("ease", () => {
  it("part de 0, arrive à 1 et borne les valeurs hors intervalle", () => {
    for (const kind of ["linear", "easeIn", "easeOut", "easeInOut"] as const) {
      expect(ease(0, kind)).toBe(0);
      expect(ease(1, kind)).toBe(1);
      expect(ease(-1, kind)).toBe(0);
      expect(ease(2, kind)).toBe(1);
    }
    expect(ease(0.5, "easeInOut")).toBe(0.5);
  });
});

describe("lerpPose", () => {
  it("renvoie les keyframes aux extrémités et interpole au milieu", () => {
    expect(lerpPose(a, b, 0)).toEqual({ ...a, scale: 1 });
    expect(lerpPose(a, b, 1)).toEqual(b);
    expect(lerpPose(a, b, 0.5)).toEqual({ x: 50, y: -25, z: -100, rotateX: 5, rotateY: 0, rotateZ: 2, scale: 1.1 });
  });
});

describe("poseToTransform", () => {
  it("produit une transformation CSS 3D", () => {
    expect(poseToTransform(b)).toBe("translate3d(100px, -50px, 0px) rotateX(0deg) rotateY(20deg) rotateZ(4deg) scale(1.2)");
  });
});

describe("scalePose", () => {
  it("réduit les translations sans toucher aux rotations", () => {
    expect(scalePose(b, 0.5)).toEqual({ ...b, x: 50, y: -25, z: 0 });
  });
});
