/** Réglages globaux du site. */
export const site = {
  name: "FCPX Studio",
  contactEmail: "contact@fcpxstudio.shop",
  /** Date de dernière mise à jour affichée sur les pages légales (AAAA-MM-JJ). */
  legalUpdated: "2026-12-01",
  /** Support acheteurs Paddle (reçus, remboursements). */
  paddleBuyerSupportUrl: "https://paddle.net",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
