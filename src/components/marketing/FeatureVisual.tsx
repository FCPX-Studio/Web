import Image from "next/image";
import type { FeatureMedia } from "@/data/types";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { mediaHref } from "@/lib/media";

const VIDEO = /\.(mp4|webm)$/i;

/** Visuel 16:9 d'une fonctionnalité : vidéo en boucle, image, ou placeholder s'il n'y a pas de média. */
export function FeatureVisual({ media }: { media?: FeatureMedia }) {
  if (!media) return <MediaPlaceholder label="Interface capture" />;

  if (VIDEO.test(media.src)) {
    return <LoopVideo src={mediaHref(media.src)} poster={media.poster && mediaHref(media.poster)} />;
  }

  return (
    <Image
      src={mediaHref(media.src)}
      alt={media.alt ?? ""}
      width={1920}
      height={1080}
      sizes="(min-width: 1068px) 58vw, 100vw"
      className="block aspect-video w-full rounded-(--radius-media) object-cover"
    />
  );
}
