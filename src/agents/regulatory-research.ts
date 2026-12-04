import type { Section } from "@/features/lexforge/model";
export function researchRegulations(corpus: Section[], countries: string[]): string[] {
  return corpus.filter((s) => countries.includes(s.jurisdiction)).map((s) => s.id);
}
