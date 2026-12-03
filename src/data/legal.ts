/** Pages légales (/legal/<doc>). Textes : messages/{en,fr}.json (Legal.docs). */
export const LEGAL_DOCS = ["terms", "privacy", "refunds", "notice"] as const;
export type LegalDoc = (typeof LEGAL_DOCS)[number];

export const isLegalDoc = (value: string): value is LegalDoc => (LEGAL_DOCS as readonly string[]).includes(value);
