"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { LocalPrice } from "@/data/commerce";
import { previewPrices } from "@/lib/paddle";

type LocalPriceContext = {
  prices: Record<string, LocalPrice>;
  request: (priceId: string) => void;
};

const Context = createContext<LocalPriceContext | null>(null);

/** Hors du thread critique : après le rendu et le chargement de la page (Safari : setTimeout). */
function whenIdle(callback: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 200);
  return () => window.clearTimeout(id);
}

/**
 * Prix dans la devise du visiteur : chaque <Price /> demande son `pri_…`, les demandes d'une
 * page sont groupées en un seul appel Paddle PricePreview, lancé quand le navigateur est libre.
 * Tant qu'aucun prix localisé n'est connu, les prix du serveur (USD) restent affichés.
 */
export function LocalPriceProvider({ children }: { children: ReactNode }) {
  const [prices, setPrices] = useState<Record<string, LocalPrice>>({});
  const [pending, setPending] = useState<string[]>([]);
  const requested = useRef(new Set<string>());

  const request = useCallback((priceId: string) => {
    if (requested.current.has(priceId)) return;
    requested.current.add(priceId);
    setPending((ids) => [...ids, priceId]);
  }, []);

  useEffect(() => {
    if (!pending.length) return;
    // Une demande arrivée avant l'appel annule et regroupe (cleanup puis nouvel effet).
    return whenIdle(() => {
      setPending([]);
      void previewPrices(pending).then((local) => setPrices((current) => ({ ...current, ...local })));
    });
  }, [pending]);

  return <Context.Provider value={{ prices, request }}>{children}</Context.Provider>;
}

/** Prix localisé d'un `pri_…` (undefined tant qu'il n'est pas connu, ou sans provider). */
export function useLocalPrice(priceId: string | undefined, enabled: boolean): LocalPrice | undefined {
  const context = useContext(Context);
  const request = context?.request;
  useEffect(() => {
    if (priceId && enabled) request?.(priceId);
  }, [priceId, enabled, request]);
  return priceId && enabled ? context?.prices[priceId] : undefined;
}
