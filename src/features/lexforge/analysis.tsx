import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Play,
  Check,
  LoaderCircle,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Globe2,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLex, createAnalysis } from "./store";
import { DEMO_FEATURE, type Analysis } from "./model";
import { Heading, ReportButton, Severity, Verified } from "./ui";
const steps = [
  ["Feature analysis", "Identify data categories, activities, and countries"],
  ["Regulatory research", "Retrieve matching corpus section IDs and exact text"],
  ["Conflict detection", "Compare mandatory duties across jurisdictions"],
  ["Compliance architecture", "Draft regional controls with protected rights"],
  ["Verification", "Exact-match every quote against the corpus"],
];
export function AnalysisPage() {
  const { corpus, demo, addAnalysis, ready } = useLex();
  const [feature, setFeature] = useState(DEMO_FEATURE);
  const [selected, setSelected] = useState<string[]>([
    "Republic of Alvaria",
    "Federation of Norland",
  ]);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const available = corpus.filter((s) => demo || !s.sample);
  const countries = [...new Set(available.map((s) => s.jurisdiction))];
  const running = step >= 0 && step < 5;
  function run() {
    setError("");
    if (!feature.trim()) {
      setError("Enter a feature to analyze.");
      return;
    }
    const chosen = selected.filter((c) => countries.includes(c));
    if (!chosen.length) {
      setError("Select at least one jurisdiction. Add provisions in Corpus Manager if needed.");
      return;
    }
    setResult(null);
    setStep(0);
    const snapshot = available.slice();
    function advance(n: number) {
      timer.current = setTimeout(() => {
        setStep(n);
        if (n < 5) advance(n + 1);
        else {
          const a = createAnalysis(
            feature.trim(),
            snapshot,
            chosen,
            demo,
            crypto.randomUUID(),
            new Date().toISOString(),
          );
          addAnalysis(a);
          setResult(a);
        }
      }, 650);
    }
    advance(1);
  }
  return (
    <div className="page">
      <Heading
        title="New analysis"
        description="Turn a product feature into a traceable regulatory assessment."
      />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <section className="panel">
          <div className="panel-heading border-b border-border">
            <h2>Define your feature</h2>
            <span className="text-[10px] text-muted-foreground">01 / INPUT</span>
          </div>
          <form
            className="p-6"
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
          >
            <label htmlFor="feature">Product feature or data activity</label>
            <textarea
              id="feature"
              rows={5}
              value={feature}
              onChange={(e) => setFeature(e.target.value)}
              disabled={running}
              required
            />
            <fieldset className="mt-6">
              <legend className="mb-3 font-semibold">Jurisdictions</legend>
              <div className="space-y-3">
                {countries.map((c) => (
                  <label
                    key={c}
                    className="flex items-center gap-3 rounded-md border border-border p-3 text-xs font-normal"
                  >
                    <input
                      type="checkbox"
                      className="size-4"
                      checked={selected.includes(c)}
                      disabled={running}
                      onChange={(e) =>
                        setSelected((s) =>
                          e.target.checked ? [...s, c] : s.filter((x) => x !== c),
                        )
                      }
                    />
                    <Globe2 size={16} />
                    {c}
                  </label>
                ))}
              </div>
              {!countries.length && (
                <p className="text-sm text-muted-foreground">
                  No custom provisions yet.{" "}
                  <Link to="/corpus" className="text-accent-strong underline">
                    Add a corpus
                  </Link>{" "}
                  to begin.
                </p>
              )}
            </fieldset>
            <div className="my-6 flex gap-2 rounded-md bg-secondary p-3 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck size={16} className="shrink-0" />
              Simulated research uses your stored provisions only. All drafts require professional
              legal review.
            </div>
            {error && (
              <p role="alert" className="mb-4 text-danger">
                {error}
              </p>
            )}
            <Button type="submit" className="h-11 w-full" disabled={running || !ready}>
              {running ? <LoaderCircle className="spin" /> : <Play />}
              {running ? "Analysis in progress" : "Run analysis"}
            </Button>
          </form>
        </section>
        <section className="panel self-start">
          <div className="panel-heading border-b border-border">
            <h2>Agent pipeline</h2>
            <span className="text-xs text-muted-foreground">
              {step < 0 ? "Ready" : `${Math.min(step, 5)} / 5 complete`}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Analysis progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.max(0, step) * 20}
            className="h-1 bg-secondary"
          >
            <div
              className={`h-1 bg-accent-strong ${["w-0", "w-1/5", "w-2/5", "w-3/5", "w-4/5", "w-full"][Math.max(0, step)]}`}
            />
          </div>
          <div aria-live="polite">
            {steps.map(([name, desc], i) => (
              <div className="pipeline-step" key={name}>
                <div
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full ${step > i ? "bg-success-soft text-success" : step === i ? "bg-accent text-accent-strong" : "bg-secondary text-muted-foreground"}`}
                >
                  {step > i ? (
                    <Check size={17} />
                  ) : step === i ? (
                    <LoaderCircle size={17} className="spin" />
                  ) : (
                    i + 1
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xs font-semibold">{name}</h3>
                  <p className="mt-1 text-[11px] text-muted-foreground">{desc}</p>
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {step > i ? "Complete" : step === i ? "Running" : "Queued"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
      {result && (
        <section className="panel mt-6" aria-live="polite">
          <div className="panel-heading border-b border-border">
            <div>
              <h2>Analysis complete</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.sections.length} provisions · {result.conflicts.length} conflicts ·{" "}
                {result.categories.join(", ")}
              </p>
            </div>
            <ReportButton analysis={result} />
          </div>
          <div className="p-6">
            {result.conflicts.map((c) => (
              <div key={c.id}>
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <h3 className="font-semibold">{c.nature}</h3>
                  <Severity severity={c.severity} />
                  <Verified verified={c.verified} />
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {c.explanation}
                </p>
                <div className="mb-4 flex gap-2 rounded-md bg-danger-soft p-4 text-xs font-semibold text-danger">
                  <AlertTriangle size={16} className="shrink-0" />
                  {c.status}
                </div>
                <p className="text-sm leading-relaxed">{c.resolution}</p>
              </div>
            ))}
            {!result.conflicts.length && (
              <p>
                No modeled localization / foreign-access conflict detected. This is not a finding of
                legal compliance; other conflicts are outside this prototype’s detection model.
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/conflicts">
                  Open conflict matrix
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setResult(null);
                  setStep(-1);
                }}
              >
                <RotateCcw />
                Start another analysis
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
