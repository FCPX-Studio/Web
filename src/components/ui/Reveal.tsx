"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Apparition progressive au scroll (une seule fois).
 * Le contenu est visible par défaut (rendu serveur, sans JS) ; il n'est masqué
 * qu'une fois hydraté et hors écran.
 */
export function Reveal({
  as: Tag = "div",
  className,
  style,
  id,
  children,
}: {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  id?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // déjà visible

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    // Masque puis observe : l'état initial "visible" sert au rendu sans JS.
    requestAnimationFrame(() => setHidden(true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} id={id} style={style} className={cx("reveal", className)} data-hidden={hidden ? "" : undefined}>
      {children}
    </Tag>
  );
}
