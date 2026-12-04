import { AlertTriangle, CheckCheck, Clock3, Download, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DISCLAIMER, type Analysis } from "./model";
import type { ReactNode } from "react";
export function Heading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Regulatory intelligence
        </div>
        <h1>{title}</h1>
        <p className="text-sm">{description}</p>
      </div>
      {action}
    </div>
  );
}
export function Severity({ severity }: { severity: string }) {
  return (
    <span className={`pill pill-${severity.toLowerCase()}`}>
      <AlertTriangle size={11} />
      {severity}
    </span>
  );
}
export function Verified({ verified }: { verified: boolean }) {
  return (
    <span className={`pill ${verified ? "pill-verified" : "pill-medium"}`}>
      {verified ? <CheckCheck size={12} /> : <Clock3 size={12} />}
      {verified ? "Exact-match verified" : "Unverified – Manual Review Required"}
    </span>
  );
}
export function exportReport(a: Analysis) {
  const report = `LEXFORGE — COMPLIANCE ANALYSIS\n${a.demo ? "DEMO – SAMPLE DATA\nSAMPLE – NOT REAL LAW\n" : ""}${a.feature}\n${a.date}\n\n${a.conflicts.map((c) => `${c.nature} | ${c.severity}\n${c.a.jurisdiction} — ${c.a.statute} ${c.a.section}\n${c.a.sample ? "SAMPLE – NOT REAL LAW\n" : ""}${c.a.text}\n${c.b.jurisdiction} — ${c.b.statute} ${c.b.section}\n${c.b.sample ? "SAMPLE – NOT REAL LAW\n" : ""}${c.b.text}\n${c.explanation}\n${c.status}\n${c.resolution}\n${c.verified ? "Exact-match verified" : "Unverified – Manual Review Required"}`).join("\n\n")}\n\n${DISCLAIMER}`;
  const url = URL.createObjectURL(new Blob([report], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `lexforge-${a.id}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
export function ReportButton({ analysis }: { analysis: Analysis }) {
  return (
    <Button variant="outline" onClick={() => exportReport(analysis)}>
      <Download />
      Export report
    </Button>
  );
}
export { ArrowUpRight };
