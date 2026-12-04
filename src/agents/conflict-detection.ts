import type { Conflict, Section } from "@/features/lexforge/model";
export function detectConflicts(sections: Section[]): Conflict[] {
  const local = sections.filter((s) => s.duty === "localization");
  const foreign = sections.filter((s) => s.duty === "foreign-access");
  return local.flatMap((a) =>
    foreign
      .filter((b) => b.jurisdiction !== a.jurisdiction)
      .map((b) => ({
        id: `${a.id}-${b.id}`,
        a,
        b,
        nature: "Data localization vs. cross-border access",
        severity: "High" as const,
        explanation: `${a.jurisdiction} prohibits transferring personal data abroad, while ${b.jurisdiction} requires foreign regulator access to that same data. Audit-log-only sharing does not satisfy the mandatory duty to access personal data; the duties cannot both be met as written.`,
        resolution: "",
        verified: false,
        status: "",
      })),
  );
}
