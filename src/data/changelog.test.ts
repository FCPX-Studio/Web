import { describe, expect, it } from "vitest";
import { changeLines } from "./changelog";

describe("changeLines", () => {
  it("returns nothing without notes", () => {
    expect(changeLines(null)).toEqual([]);
    expect(changeLines(undefined)).toEqual([]);
    expect(changeLines("")).toEqual([]);
    expect(changeLines(" \n\n ")).toEqual([]);
  });

  it("splits one change per line, skipping blank lines", () => {
    expect(changeLines("New depth grading mode\n\r\nFaster depth map\r\n")).toEqual(["New depth grading mode", "Faster depth map"]);
  });

  it("strips list markers and surrounding spaces", () => {
    expect(changeLines("- Added X\n  * Fixed Y  \n• Improved Z")).toEqual(["Added X", "Fixed Y", "Improved Z"]);
  });

  it("keeps hyphens inside a line", () => {
    expect(changeLines("Re-render on resize\n-1 frame offset fixed")).toEqual(["Re-render on resize", "1 frame offset fixed"]);
  });
});
