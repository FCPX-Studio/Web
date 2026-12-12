import { afterEach, describe, expect, it, vi } from "vitest";
import { emailIconFile, emailIconSource, extensionIcon, mediaHref } from "./media";

describe("mediaHref", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("résout un chemin relatif sur le bucket des médias, segments encodés", () => {
    vi.stubEnv("NEXT_PUBLIC_MEDIA_URL", "https://media.fcpxstudio.shop");
    expect(mediaHref("depth_studio_hero.mp4")).toBe("https://media.fcpxstudio.shop/depth_studio_hero.mp4");
    expect(mediaHref("depth studio/hero #1.mp4")).toBe("https://media.fcpxstudio.shop/depth%20studio/hero%20%231.mp4");
  });

  it("laisse intacts les chemins de /public et les URLs complètes", () => {
    vi.stubEnv("NEXT_PUBLIC_MEDIA_URL", "https://media.fcpxstudio.shop");
    expect(mediaHref("/media/extensions/depth-studio/hero-poster.webp")).toBe("/media/extensions/depth-studio/hero-poster.webp");
    expect(mediaHref("https://cdn.example.com/a.mp4")).toBe("https://cdn.example.com/a.mp4");
  });
});

describe("extensionIcon", () => {
  it("suit la convention /media/extensions/<slug>/app-icon.webp si l'icône est fournie", () => {
    expect(extensionIcon({ slug: "depth-studio", icon: true })).toBe("/media/extensions/depth-studio/app-icon.webp");
    expect(extensionIcon({ slug: "trim-assist" })).toBeUndefined();
  });
});

describe("emailIconSource", () => {
  const plugins = [
    { bundleId: "com.fcpxstudio.DepthStudio", slug: "depth-studio", icon: true },
    { bundleId: "com.fcpxstudio.TrimAssist", slug: "trim-assist" },
  ];

  it("retrouve l'icône d'une extension depuis son bundle ID", () => {
    expect(emailIconFile("com.fcpxstudio.DepthStudio")).toBe("com.fcpxstudio.DepthStudio.png");
    expect(emailIconSource("com.fcpxstudio.DepthStudio.png", plugins)).toBe("/media/extensions/depth-studio/app-icon.webp");
  });

  it("ne renvoie rien sans icône, pour un bundle ID inconnu ou une autre extension", () => {
    expect(emailIconSource("com.fcpxstudio.TrimAssist.png", plugins)).toBeUndefined();
    expect(emailIconSource("com.fcpxstudio.Unknown.png", plugins)).toBeUndefined();
    expect(emailIconSource("com.fcpxstudio.DepthStudio", plugins)).toBeUndefined();
    expect(emailIconSource("com.fcpxstudio.DepthStudio.webp", plugins)).toBeUndefined();
  });
});
