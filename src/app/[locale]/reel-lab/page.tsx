import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReelLab } from "@/components/marketing/ReelLab";
import { resolvedHeroReel } from "@/data/hero-reel";

export const metadata: Metadata = { title: "Reel lab", robots: { index: false, follow: false } };

/** TEMPORAIRE : réglage des keyframes du hero de l'accueil. Indisponible en production. */
export default function ReelLabPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <ReelLab clips={resolvedHeroReel()} />;
}
