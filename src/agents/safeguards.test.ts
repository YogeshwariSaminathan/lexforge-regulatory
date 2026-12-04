import { describe, it, expect } from "vitest";
import { checkSafeguards, designArchitecture } from "./compliance-architecture";
import { detectConflicts } from "./conflict-detection";
import { verifyConflicts } from "./verification";
import { sampleCorpus, verifyQuote } from "@/features/lexforge/model";
import { researchRegulations } from "./regulatory-research";
const valid = { erasure: true, breachDeadlineHours: 72, consumerRights: true };
describe("mandatory legal safeguards", () => {
  it("blocks removal of the right to erasure", () =>
    expect(checkSafeguards({ ...valid, erasure: false })).toBe("Blocked by safeguard"));
  it("blocks weakened breach notification beyond 72 hours", () =>
    expect(checkSafeguards({ ...valid, breachDeadlineHours: 73 })).toBe("Blocked by safeguard"));
  it("blocks removal of consumer rights", () =>
    expect(checkSafeguards({ ...valid, consumerRights: false })).toBe("Blocked by safeguard"));
  it("preserves the sample 72-hour deadline", () =>
    expect(checkSafeguards(valid)).toBe("Safeguards preserved"));
  it("escalates incompatible mandatory duties instead of claiming resolution", () => {
    const conflicts = designArchitecture(detectConflicts(sampleCorpus));
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]?.status).toBe("Irreconcilable – escalate to legal counsel");
    expect(conflicts[0]?.severity).toBe("High");
  });
  it("returns only stored section IDs for research", () =>
    expect(researchRegulations(sampleCorpus, ["Republic of Alvaria"])).toEqual([
      "ALV-12",
      "ALV-19",
    ]));
  it("accepts exact substrings and rejects invented quotations", () => {
    const text = "Personal data must be stored within the territory";
    expect(verifyQuote("must be stored", text)).toBe(true);
    expect(verifyQuote("may be stored", text)).toBe(false);
    expect(verifyQuote("", text)).toBe(false);
  });
  it("marks tampered quotations unverified", () => {
    const conflict = detectConflicts(sampleCorpus)[0];
    if (!conflict) throw new Error("Expected demo conflict");
    expect(
      verifyConflicts(
        [{ ...conflict, a: { ...conflict.a, text: "Invented legal text" } }],
        sampleCorpus,
      )[0]?.verified,
    ).toBe(false);
    expect(verifyConflicts([conflict], sampleCorpus)[0]?.verified).toBe(true);
  });
  it("marks all sample statutes fictional", () =>
    expect(sampleCorpus.every((s) => s.sample)).toBe(true));
});
