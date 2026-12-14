/**
 * Notes d'une version (`ProductVersion.description`, saisie à la main en base) → une puce par ligne.
 * Lignes vides ignorées, un éventuel « - », « * » ou « • » en début de ligne retiré.
 */
export function changeLines(description: string | null | undefined): string[] {
  if (!description) return [];
  return description
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
}
