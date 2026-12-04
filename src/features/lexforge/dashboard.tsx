import { Link } from "@tanstack/react-router";
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  Clock3,
  Plus,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Globe2,
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { useLex } from "./store";
import { Heading, Severity, ReportButton } from "./ui";
export function Dashboard() {
  const { history, corpus, demo } = useLex();
  const analyses = history.filter((a) => a.demo === demo);
  const conflicts = analyses.flatMap((a) => a.conflicts);
  const latest = analyses[0];
  const count = new Set(analyses.flatMap((a) => a.sections.map((s) => s.id))).size;
  const metrics = [
    {
      label: "Regulations analyzed",
      value: count.toString().padStart(2, "0"),
      icon: FileText,
      sub: `Across ${new Set(analyses.flatMap((a) => a.countries)).size} jurisdictions`,
      tone: "text-muted-foreground",
    },
    {
      label: "Conflicts found",
      value: conflicts.length.toString().padStart(2, "0"),
      icon: AlertTriangle,
      sub: `${conflicts.filter((c) => c.severity === "High").length} high-severity conflicts`,
      tone: "text-danger",
    },
    {
      label: "Compliance status",
      value: conflicts.length ? "Needs review" : analyses.length ? "No conflicts" : "Not assessed",
      icon: ShieldCheck,
      sub: conflicts.length ? "Legal counsel review required" : "Run an analysis to assess risk",
      tone: "text-warning",
    },
    {
      label: "Pending reviews",
      value: conflicts.length.toString().padStart(2, "0"),
      icon: Clock3,
      sub: "Awaiting professional review",
      tone: "text-muted-foreground",
    },
  ];
  const risks = ["High", "Medium", "Low"].map((severity) => ({
    name: severity,
    conflicts: conflicts.filter((c) => c.severity === severity).length,
  }));
  return (
    <div className="page">
      <Heading
        title="Compliance dashboard"
        description="A clear view of your cross-jurisdictional regulatory landscape."
        action={
          <Button asChild className="h-11">
            <Link to="/analysis">
              <Plus />
              New analysis
            </Link>
          </Button>
        }
      />
      {demo && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-accent-strong/15 bg-accent px-5 py-4">
          <div className="flex items-center gap-3">
            <FlaskIcon />
            <div>
              <p className="text-xs font-semibold">Your demo workspace is ready</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Explore a sample conflict between Alvaria and Norland. All sample statutes are
                fictional.
              </p>
            </div>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/analysis">
              Try demo analysis <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="panel kpi">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">{m.label}</span>
              <m.icon size={33} className="kpi-icon" />
            </div>
            <div
              className={`kpi-number ${m.label === "Compliance status" ? "text-[23px] leading-[48px]" : ""}`}
            >
              {m.value}
            </div>
            <div className={`flex items-center gap-1.5 text-[11px] ${m.tone}`}>
              {m.label === "Compliance status" ? (
                <Clock3 size={12} />
              ) : (
                <span className="size-1 rounded-full bg-current" />
              )}
              {m.sub}
            </div>
          </div>
        ))}
      </div>
      <div className="mb-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Conflict risk overview</h2>
              <p className="mt-1 text-xs text-muted-foreground">Identified conflicts by severity</p>
            </div>
            <span className="rounded border border-border px-3 py-1.5 text-[11px] text-muted-foreground">
              All analyses
            </span>
          </div>
          <div
            className="h-[220px] px-5 pb-3"
            role="img"
            aria-label={`Risk chart: ${risks.map((r) => `${r.name}: ${r.conflicts}`).join(", ")}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={risks}
                barSize={46}
                margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
              >
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <Tooltip cursor={{ fill: "var(--secondary)" }} />
                <Bar
                  isAnimationActive={false}
                  dataKey="conflicts"
                  name="Conflicts"
                  fill="var(--accent-strong)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-5 border-t border-border py-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm bg-accent-strong" />
              Detected conflicts
            </span>
            <span>Mandatory duties are never bypassed</span>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>Safeguards & verification</h2>
            <ShieldCheck size={18} className="text-success" />
          </div>
          <div className="space-y-5 px-6 pb-6">
            {[
              {
                title: "Exact legal citations",
                detail: "Quotes checked against the stored corpus",
              },
              {
                title: "Fundamental rights protected",
                detail: "Erasure, notification & consumer rights",
              },
              {
                title: "Human review by design",
                detail: "Irreconcilable duties escalated to counsel",
              },
            ].map((s) => (
              <div className="flex items-start gap-3" key={s.title}>
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success" />
                <div>
                  <p className="text-xs font-semibold">{s.title}</p>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">{s.detail}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-md bg-success-soft p-3 text-[11px] font-medium text-success">
              <ShieldCheck size={15} />
              All analysis safeguards active
            </div>
          </div>
        </section>
      </div>
      <section className="panel mb-6">
        <div className="panel-heading">
          <div>
            <h2>Recent analysis</h2>
            <p className="mt-1 text-xs text-muted-foreground">Your latest regulatory assessments</p>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/conflicts">
              View conflict matrix <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th>Feature / analysis</th>
                <th>Jurisdictions</th>
                <th>Conflicts</th>
                <th>Status</th>
                <th>Report</th>
              </tr>
            </thead>
            <tbody>
              {analyses.slice(0, 4).map((a) => (
                <tr key={a.id}>
                  <td>
                    <div className="flex gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border">
                        <FileText size={16} />
                      </div>
                      <div>
                        <Link to="/conflicts" className="text-xs font-semibold">
                          {a.feature}
                        </Link>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {new Date(a.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            timeZone: "UTC",
                          })}{" "}
                          · {a.demo ? "Sample analysis" : "Custom analysis"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Globe2 size={13} />
                      {a.countries.length} jurisdictions
                    </div>
                  </td>
                  <td>
                    {a.conflicts.length ? (
                      <Severity severity="High" />
                    ) : (
                      <span className="text-xs">None detected</span>
                    )}
                  </td>
                  <td>
                    <span className="pill pill-medium">
                      <Clock3 size={11} />
                      {a.conflicts.length ? "Needs review" : "Draft complete"}
                    </span>
                  </td>
                  <td>
                    <ReportButton analysis={a} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!analyses.length && (
            <p className="p-10 text-center text-muted-foreground">No analyses yet in this mode.</p>
          )}
        </div>
      </section>
      <div className="grid gap-6 sm:grid-cols-2">
        <Link to="/corpus" className="panel flex items-center gap-4 p-5">
          <Database className="text-accent-strong" size={22} />
          <div className="flex-1">
            <h2 className="text-sm font-semibold">Regulatory corpus</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {corpus.filter((s) => demo || !s.sample).length} provisions available for research
            </p>
          </div>
          <ArrowUpRight size={17} className="text-muted-foreground" />
        </Link>
        <Link to="/architecture" className="panel flex items-center gap-4 p-5">
          <Globe2 className="text-accent-strong" size={22} />
          <div className="flex-1">
            <h2 className="text-sm font-semibold">Compliance architecture</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {latest
                ? "Review regional controls and open legal risks"
                : "Regional controls & implementation planning"}
            </p>
          </div>
          <ArrowUpRight size={17} className="text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
function FlaskIcon() {
  return <FileText size={20} className="shrink-0 text-accent-strong" />;
}
