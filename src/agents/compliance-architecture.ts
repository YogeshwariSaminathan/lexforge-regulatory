import { architectureProposal, type Conflict } from "@/features/lexforge/model";
export type Proposal = { erasure: boolean; breachDeadlineHours: number; consumerRights: boolean };
export function checkSafeguards(p: Proposal) {
  return !p.erasure || p.breachDeadlineHours > 72 || !p.consumerRights
    ? "Blocked by safeguard"
    : "Safeguards preserved";
}
export function designArchitecture(conflicts: Conflict[]): Conflict[] {
  return conflicts.map((c) => ({
    ...c,
    resolution: `${architectureProposal} This planning draft mitigates exposure but does not resolve the mandatory personal-data audit duty.`,
    status: "Irreconcilable – escalate to legal counsel",
  }));
}
