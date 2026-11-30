import { Reveal } from "@/components/ui/Reveal";

/** Témoignage centré : citation en grand, auteur en dessous. */
export function Testimonial({ quote, author }: { quote: string; author: string }) {
  return (
    <Reveal as="figure" className="wrap text-center">
      <blockquote className="quote">“{quote}”</blockquote>
      <figcaption className="mt-6 text-[15px] text-fg-muted">{author}</figcaption>
    </Reveal>
  );
}
