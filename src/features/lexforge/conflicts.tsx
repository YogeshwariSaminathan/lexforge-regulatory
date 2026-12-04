import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronRight,
  Search,
  ArrowDownUp,
  Table2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLex } from "./store";
import { Heading, Severity, Verified, ReportButton } from "./ui";
import type { Conflict } from "./model";
export function ConflictsPage() {
  const { history, demo } = useLex();
  const analyses = history.filter((a) => a.demo === demo);
  const [analysisId, setAnalysisId] = useState("all");
  const [severity, setSeverity] = useState("all");
  const [query, setQuery] = useState("");
  const [asc, setAsc] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);
  const records = analyses
    .filter((a) => analysisId === "all" || a.id === analysisId)
    .flatMap((a) => a.conflicts.map((c) => ({ ...c, key: `${a.id}-${c.id}`, feature: a.feature })));
  const rank = { High: 3, Medium: 2, Low: 1 };
  const filtered = records
    .filter(
      (c) =>
        (severity === "all" || c.severity === severity) &&
        `${c.nature} ${c.a.jurisdiction} ${c.b.jurisdiction} ${c.feature}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) => (rank[a.severity] - rank[b.severity]) * (asc ? 1 : -1));
  function toggle(id: string) {
    setExpanded((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }
  return (
    <div className="page">
      <Heading
        title="Conflict matrix"
        description="Inspect conflicting duties, exact citations, and proposed controls."
        action={
          analyses[0] ? (
            <ReportButton analysis={analyses.find((a) => a.id === analysisId) ?? analyses[0]} />
          ) : undefined
        }
      />
      <div className="mb-6 flex items-center gap-3 rounded-md border border-warning/15 bg-warning-soft p-4 text-xs text-warning">
        <AlertTriangle size={18} className="shrink-0" />
        Unresolvable mandatory duties are escalated, never bypassed. Regional controls are planning
        drafts, not legal clearance.
      </div>
      <section className="panel">
        <div className="flex flex-wrap items-end gap-4 border-b border-border p-5">
          <div className="min-w-40 flex-1">
            <label htmlFor="conflict-search" className="text-xs">
              Search conflicts
            </label>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-3.5 text-muted-foreground" />
              <input
                id="conflict-search"
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jurisdiction or conflict…"
              />
            </div>
          </div>
          <div>
            <label htmlFor="severity-filter" className="text-xs">
              Severity
            </label>
            <select
              id="severity-filter"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
            >
              <option value="all">All severities</option>
              {["High", "Medium", "Low"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="max-w-64">
            <label htmlFor="analysis-filter" className="text-xs">
              Analysis
            </label>
            <select
              id="analysis-filter"
              value={analysisId}
              onChange={(e) => setAnalysisId(e.target.value)}
            >
              <option value="all">All analyses</option>
              {analyses.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.feature}
                </option>
              ))}
            </select>
          </div>
          <Button variant="outline" className="h-11" onClick={() => setAsc(!asc)}>
            <ArrowDownUp />
            Severity {asc ? "↑" : "↓"}
          </Button>
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[1900px]">
            <thead>
              <tr>
                {[
                  "",
                  "Jurisdiction A",
                  "Statute & Section A",
                  "Exact Legal Text A",
                  "Jurisdiction B",
                  "Statute & Section B",
                  "Exact Legal Text B",
                  "Nature of Conflict",
                  "Severity",
                  "Legal Explanation",
                  "Proposed Resolution",
                  "Verification",
                ].map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <MatrixRow
                  key={c.key}
                  conflict={c}
                  expanded={expanded.includes(c.key)}
                  toggle={() => toggle(c.key)}
                />
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-4 p-4 md:hidden">
          {filtered.map((c) => (
            <article key={c.key} className="border-b border-border pb-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold">{c.nature}</h2>
                <Severity severity={c.severity} />
              </div>
              <p className="my-3 text-xs text-muted-foreground">
                {c.a.jurisdiction} ↔ {c.b.jurisdiction}
              </p>
              <Verified verified={c.verified} />
              <Button
                variant="ghost"
                className="mt-3 w-full"
                aria-expanded={expanded.includes(c.key)}
                onClick={() => toggle(c.key)}
              >
                {expanded.includes(c.key) ? <ChevronDown /> : <ChevronRight />}Legal citations &
                resolution
              </Button>
              {expanded.includes(c.key) && <ConflictDetail conflict={c} />}
            </article>
          ))}
        </div>
        {!filtered.length && (
          <div className="p-14 text-center">
            <Table2 size={32} className="mx-auto mb-4 text-muted-foreground" />
            <h2 className="font-semibold">No matching conflicts</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Change your filters or run a new analysis.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/analysis">New analysis</Link>
            </Button>
          </div>
        )}
        <div className="border-t border-border px-5 py-4 text-xs text-muted-foreground">
          {filtered.length} conflict{filtered.length === 1 ? "" : "s"} · Quotes sourced directly
          from stored corpus
        </div>
      </section>
    </div>
  );
}
function MatrixRow({
  conflict: c,
  expanded,
  toggle,
}: {
  conflict: Conflict;
  expanded: boolean;
  toggle: () => void;
}) {
  return (
    <>
      <tr className="text-xs">
        <td>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Expand conflict details"
            aria-expanded={expanded}
            onClick={toggle}
          >
            {expanded ? <ChevronDown /> : <ChevronRight />}
          </Button>
        </td>
        <td>{c.a.jurisdiction}</td>
        <td>
          {c.a.statute}
          <strong className="mt-2 block">{c.a.section}</strong>
          {c.a.sample && (
            <span className="mt-2 block text-[9px] font-semibold text-warning">
              SAMPLE – NOT REAL LAW
            </span>
          )}
        </td>
        <td className="min-w-60 leading-relaxed">“{c.a.text}”</td>
        <td>{c.b.jurisdiction}</td>
        <td>
          {c.b.statute}
          <strong className="mt-2 block">{c.b.section}</strong>
          {c.b.sample && (
            <span className="mt-2 block text-[9px] font-semibold text-warning">
              SAMPLE – NOT REAL LAW
            </span>
          )}
        </td>
        <td className="min-w-60 leading-relaxed">“{c.b.text}”</td>
        <td>{c.nature}</td>
        <td>
          <Severity severity={c.severity} />
        </td>
        <td className="min-w-64 leading-relaxed">{c.explanation}</td>
        <td className="min-w-64 leading-relaxed">
          <strong className="mb-2 block text-danger">{c.status}</strong>
          {c.resolution}
        </td>
        <td>
          <Verified verified={c.verified} />
        </td>
      </tr>
      {expanded && (
        <tr>
          <td colSpan={12}>
            <ConflictDetail conflict={c} />
          </td>
        </tr>
      )}
    </>
  );
}
function ConflictDetail({ conflict: c }: { conflict: Conflict }) {
  return (
    <div className="space-y-4 py-4 text-sm leading-relaxed">
      <div className="grid gap-4 md:grid-cols-2">
        {[c.a, c.b].map((s) => (
          <div key={s.id} className="border-l-2 border-accent-strong pl-4">
            <h3 className="font-semibold">
              {s.jurisdiction} · {s.statute} {s.section}
            </h3>
            {s.sample && (
              <p className="my-2 text-[10px] font-semibold text-warning">SAMPLE – NOT REAL LAW</p>
            )}
            <blockquote>“{s.text}”</blockquote>
          </div>
        ))}
      </div>
      <p>
        <strong>Legal explanation: </strong>
        {c.explanation}
      </p>
      <p className="font-semibold text-danger">{c.status}</p>
      <p>
        <strong>Proposed resolution: </strong>
        {c.resolution}
      </p>
      <Verified verified={c.verified} />
    </div>
  );
}
