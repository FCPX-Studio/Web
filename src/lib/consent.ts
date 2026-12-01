/**
 * Consentement aux cookies de mesure d'audience (Google Analytics), stocké dans le navigateur.
 * Le choix expire après 13 mois (recommandation CNIL) : le bandeau réapparaît alors.
 */
export type Consent = "granted" | "denied";

/** ID de mesure GA4 (G-…). Sans lui : ni bandeau, ni Google Analytics. */
export const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "";

const KEY = "cookie-consent";
const MAX_AGE_MS = 395 * 24 * 60 * 60 * 1000;
const listeners = new Set<() => void>();
let reopened = false;
/** Choix de la session si le stockage est indisponible (navigation privée stricte). */
let memory: Consent | null = null;

function read(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { value: Consent; at: number } | null;
    if (!saved || Date.now() - saved.at > MAX_AGE_MS) return null;
    return saved.value;
  } catch {
    return memory;
  }
}

/** Instantané pour useSyncExternalStore : choix enregistré, ou null si le bandeau doit s'afficher. */
export function getConsent(): Consent | null {
  return reopened ? null : read();
}

/** Choix enregistré, même quand le bandeau est rouvert (GA reste chargé tant qu'on n'a pas refusé). */
export function getSavedConsent(): Consent | null {
  return read();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

const notify = () => listeners.forEach((l) => l());

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {
    memory = value;
  }
  reopened = false;
  if (gaId) (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = value === "denied";
  if (value === "denied") deleteAnalyticsCookies();
  notify();
}

/** Rouvre le bandeau (lien « Cookie settings » du pied de page). */
export function reopenConsent() {
  reopened = true;
  notify();
}

/** Supprime les cookies GA (_ga, _ga_*) après un refus. */
function deleteAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
