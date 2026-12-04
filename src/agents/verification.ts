import { verifyQuote, type Conflict, type Section } from "@/features/lexforge/model";
export function verifyConflicts(conflicts: Conflict[], corpus: Section[]) {
  return conflicts.map((c) => ({
    ...c,
    verified: [c.a, c.b].every((s) => {
      const stored = corpus.find((item) => item.id === s.id);
      return !!stored && verifyQuote(s.text, stored.text);
    }),
  }));
}
