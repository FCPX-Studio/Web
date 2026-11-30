"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/**
 * Lien de carte qui transmet la position du curseur au CSS (--mx/--my, --mx2/--my2)
 * avec inertie : le premier point rattrape vite le curseur, le second plus lentement,
 * ce qui donne à la lumière un mouvement fluide.
 */
export function GlassLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const s = useRef({ tx: 0, ty: 0, x1: 0, y1: 0, x2: 0, y2: 0, raf: 0, el: null as HTMLElement | null });

  useEffect(() => {
    const state = s.current;
    return () => cancelAnimationFrame(state.raf);
  }, []);

  const apply = () => {
    const { el, x1, y1, x2, y2 } = s.current;
    if (!el) return;
    el.style.setProperty("--mx", `${x1}px`);
    el.style.setProperty("--my", `${y1}px`);
    el.style.setProperty("--mx2", `${x2}px`);
    el.style.setProperty("--my2", `${y2}px`);
  };

  const tick = () => {
    const st = s.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k1 = reduce ? 1 : 0.16;
    const k2 = reduce ? 1 : 0.06;
    st.x1 += (st.tx - st.x1) * k1;
    st.y1 += (st.ty - st.y1) * k1;
    st.x2 += (st.tx - st.x2) * k2;
    st.y2 += (st.ty - st.y2) * k2;
    apply();
    const moving = Math.abs(st.tx - st.x2) + Math.abs(st.ty - st.y2) > 0.5;
    st.raf = moving ? requestAnimationFrame(tick) : 0;
  };

  const track = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    s.current.el = el;
    s.current.tx = e.clientX - r.left;
    s.current.ty = e.clientY - r.top;
  };

  return (
    <Link
      href={href}
      className={className}
      style={style}
      onPointerEnter={(e) => {
        track(e);
        const st = s.current;
        st.x1 = st.x2 = st.tx; // la lumière part du point d'entrée
        st.y1 = st.y2 = st.ty;
        apply();
      }}
      onPointerMove={(e) => {
        track(e);
        if (!s.current.raf) s.current.raf = requestAnimationFrame(tick);
      }}
    >
      {children}
    </Link>
  );
}
