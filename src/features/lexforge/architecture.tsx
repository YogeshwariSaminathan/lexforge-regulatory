import { useEffect, useState } from "react";
import {
  Database,
  KeyRound,
  ScrollText,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { useLex } from "./store";
import { Heading, ReportButton } from "./ui";
import { checkSafeguards } from "@/agents/compliance-architecture";
import { Button } from "@/components/ui/button";
const checks = [
  "Deploy isolated regional data stores",
  "Keep personal data out of shared audit logs",
  "Enforce least-privilege regional roles",
  "Propagate erasure across stores and backups",
  "Validate 72-hour breach-notification workflows",
  "Preserve consumer access and correction",
  "Obtain counsel review of mandatory audit access",
];
export function ArchitecturePage() {
  const { history, demo } = useLex();
  const latest = history.find((a) => a.demo === demo);
  const [checked, setChecked] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [erasure, setErasure] = useState(true);
  const [consumer, setConsumer] = useState(true);
  const [hours, setHours] = useState(72);
  const [verdict, setVerdict] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lexforge-checklist");
      if (raw) {
        const value: unknown = JSON.parse(raw);
        if (Array.isArray(value) && value.every((v) => typeof v === "string")) setChecked(value);
      }
    } catch {
      /* defaults */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem("lexforge-checklist", JSON.stringify(checked));
      } catch {
        /* session only */
      }
    }
  }, [checked, loaded]);
  return (
    <div className="page">
      <Heading
        title="Compliance architecture"
        description="Regional controls, protected rights, and a clear path to human review."
        action={latest ? <ReportButton analysis={latest} /> : undefined}
      />
      <div className="mb-6 flex items-start gap-3 rounded-md border border-warning/20 bg-warning-soft p-4 text-xs leading-relaxed text-warning">
        <AlertTriangle size={18} className="shrink-0" />
        <div>
          <strong>Planning draft — not a resolution of incompatible duties.</strong>
          <p className="mt-1">
            Audit-log-only sharing cannot satisfy a mandate for foreign access to personal data.
            Irreconcilable – escalate to legal counsel.
          </p>
        </div>
      </div>
      <section className="panel mb-6">
        <div className="panel-heading border-b border-border">
          <h2>Regional data-flow architecture</h2>
          <span className="pill pill-demo">
            {demo ? "SAMPLE – NOT REAL LAW" : "TECHNICAL PLANNING DRAFT"}
          </span>
        </div>
        <div className="overflow-x-auto p-5">
          <svg
            viewBox="0 0 950 295"
            className="diagram min-w-[570px]"
            role="img"
            aria-label="Regional architecture: feature gateway routes personal data to isolated regional stores. Only non-personal audit logs cross borders. Regional erasure covers every backup."
          >
            <defs>
              <marker
                id="flow-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10" />
              </marker>
            </defs>
            <rect x="20" y="110" width="150" height="66" rx="6" />
            <text x="95" y="138" textAnchor="middle">
              Product feature
            </text>
            <text x="95" y="158" textAnchor="middle">
              Regional routing
            </text>
            <path d="M170 143 H215 V80 H260" markerEnd="url(#flow-arrow)" />
            <path d="M215 143 V219 H260" markerEnd="url(#flow-arrow)" />
            <rect className="region" x="260" y="22" width="330" height="115" rx="6" />
            <text x="280" y="47">
              {demo ? "Republic of Alvaria" : "Jurisdiction A"} · in-country boundary
            </text>
            <rect x="280" y="63" width="130" height="48" rx="5" />
            <text x="345" y="91" textAnchor="middle">
              Personal data
            </text>
            <rect x="435" y="63" width="130" height="48" rx="5" />
            <text x="500" y="91" textAnchor="middle">
              Local backup
            </text>
            <line x1="410" y1="87" x2="435" y2="87" />
            <rect className="region" x="260" y="161" width="330" height="115" rx="6" />
            <text x="280" y="187">
              {demo ? "Federation of Norland" : "Jurisdiction B"} · in-country boundary
            </text>
            <rect x="280" y="202" width="130" height="48" rx="5" />
            <text x="345" y="230" textAnchor="middle">
              Personal data
            </text>
            <rect x="435" y="202" width="130" height="48" rx="5" />
            <text x="500" y="230" textAnchor="middle">
              Local backup
            </text>
            <line x1="410" y1="226" x2="435" y2="226" />
            <path d="M590 80 H630 V143 H700" markerEnd="url(#flow-arrow)" />
            <path d="M590 219 H630 V143" />
            <text x="654" y="117" textAnchor="middle">
              No personal data
            </text>
            <rect x="700" y="110" width="220" height="66" rx="6" />
            <text x="810" y="138" textAnchor="middle">
              Non-personal audit logs
            </text>
            <text x="810" y="158" textAnchor="middle">
              Controlled regulator review
            </text>
          </svg>
        </div>
        <p className="border-t border-border px-6 py-4 text-xs leading-relaxed text-muted-foreground">
          Requests are routed to regional stores. Raw personal data and backups remain within their
          regional boundary. Sanitized audit events use a separate review channel; erasure
          propagates to every regional replica and backup.
        </p>
      </section>
      <div className="mb-6 grid gap-5 lg:grid-cols-3">
        {[
          {
            icon: Database,
            title: "Regional storage strategy",
            body: "Isolated stores per country, regional encryption keys, in-country backups, and no automatic cross-border replication. Erasure applies to all copies and backups.",
          },
          {
            icon: KeyRound,
            title: "Access control policies",
            body: "Least-privilege roles scoped to region. Separate operational and regulator permissions; require approval for privileged access and record each access decision.",
          },
          {
            icon: ScrollText,
            title: "Cross-border audit mechanism",
            body: "Share only sanitized, non-personal audit logs through an immutable review channel. Inspect for re-identification risk. Raw-data access remains unresolved pending counsel.",
          },
        ].map((item) => (
          <article key={item.title} className="panel p-6">
            <item.icon size={22} className="mb-4 text-accent-strong" />
            <h2 className="mb-3 text-sm font-semibold">{item.title}</h2>
            <p className="text-xs leading-6 text-muted-foreground">{item.body}</p>
          </article>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel">
          <div className="panel-heading border-b border-border">
            <h2>Implementation checklist</h2>
            <span className="text-xs text-muted-foreground">
              {checked.length} / {checks.length}
            </span>
          </div>
          <div className="space-y-4 p-6">
            {checks.map((item, i) => (
              <label
                key={item}
                htmlFor={`check-${i}`}
                className="flex items-start gap-3 text-xs font-normal"
              >
                <input
                  id={`check-${i}`}
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0"
                  checked={checked.includes(item)}
                  onChange={(e) =>
                    setChecked((c) =>
                      e.target.checked ? [...c, item] : c.filter((x) => x !== item),
                    )
                  }
                />
                <span className="leading-relaxed">{item}</span>
              </label>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading border-b border-border">
            <h2>Technical & legal risk assessment</h2>
            <AlertTriangle size={17} className="text-warning" />
          </div>
          <div className="space-y-5 p-6">
            <div>
              <span className="pill pill-high">
                <AlertTriangle size={11} />
                High · Legal
              </span>
              <p className="mt-2 text-xs leading-relaxed">
                Foreign personal-data audit access and territorial transfer prohibition are
                incompatible as written. No technical workaround establishes legal compliance.
              </p>
            </div>
            <div>
              <span className="pill pill-medium">
                <AlertTriangle size={11} />
                Medium · Technical
              </span>
              <p className="mt-2 text-xs leading-relaxed">
                Audit logs may enable re-identification. Validate sanitization, retention controls,
                backup erasure, and regional failover before deployment.
              </p>
            </div>
            <div className="flex gap-2 text-xs text-success">
              <CheckCircle2 size={16} className="shrink-0" />
              Protected rights remain mandatory in every region.
            </div>
          </div>
        </section>
      </div>
      <section className="panel mt-6">
        <div className="panel-heading border-b border-border">
          <h2>Proposal safeguard check</h2>
          <ShieldCheck size={18} className="text-success" />
        </div>
        <form
          className="flex flex-wrap items-end gap-6 p-6"
          onSubmit={(e) => {
            e.preventDefault();
            setVerdict(
              checkSafeguards({ erasure, consumerRights: consumer, breachDeadlineHours: hours }),
            );
          }}
        >
          <label className="flex items-center gap-2 text-xs font-normal">
            <input
              type="checkbox"
              className="size-4"
              checked={erasure}
              onChange={(e) => {
                setErasure(e.target.checked);
                setVerdict("");
              }}
            />
            Honor erasure in all regions
          </label>
          <label className="flex items-center gap-2 text-xs font-normal">
            <input
              type="checkbox"
              className="size-4"
              checked={consumer}
              onChange={(e) => {
                setConsumer(e.target.checked);
                setVerdict("");
              }}
            />
            Preserve consumer rights
          </label>
          <div className="w-48">
            <label htmlFor="deadline" className="text-xs">
              Breach notification (hours)
            </label>
            <input
              id="deadline"
              type="number"
              min={1}
              required
              value={hours}
              onChange={(e) => {
                setHours(Number(e.target.value));
                setVerdict("");
              }}
            />
          </div>
          <Button type="submit" variant="outline">
            <ShieldCheck />
            Check proposal
          </Button>
          {verdict && (
            <p
              role="status"
              className={`w-full text-xs font-semibold ${verdict === "Blocked by safeguard" ? "text-danger" : "text-success"}`}
            >
              {verdict}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
