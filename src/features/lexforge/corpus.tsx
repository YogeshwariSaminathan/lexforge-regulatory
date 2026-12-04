import { useRef, useState } from "react";
import { Upload, Plus, Search, FileText, Trash2, CheckCheck, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLex } from "./store";
import { verifyQuote, type Section } from "./model";
import { Heading } from "./ui";
export function CorpusPage() {
  const { corpus, setCorpus, demo } = useLex();
  const [jurisdiction, setJurisdiction] = useState("");
  const [statute, setStatute] = useState("");
  const [text, setText] = useState("");
  const [duty, setDuty] = useState<Section["duty"]>("other");
  const [sample, setSample] = useState(false);
  const [search, setSearch] = useState("");
  const [quote, setQuote] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [verified, setVerified] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const upload = useRef<HTMLInputElement>(null);
  const sections = corpus.filter((s) => demo || !s.sample);
  const shown = sections.filter((s) =>
    `${s.jurisdiction} ${s.statute} ${s.text}`.toLowerCase().includes(search.toLowerCase()),
  );
  function save() {
    if (!jurisdiction.trim() || !statute.trim() || !text.trim()) {
      setMessage("Enter jurisdiction, statute name, and provision text.");
      return;
    }
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim());
    const batch = paragraphs.map((p, i): Section => ({
      id: crypto.randomUUID(),
      jurisdiction: jurisdiction.trim(),
      statute: statute.trim(),
      section: `§ ${i + 1}`,
      text: p,
      sample,
      duty,
    }));
    setCorpus([...corpus, ...batch]);
    setText("");
    setMessage(`${batch.length} provision${batch.length === 1 ? "" : "s"} added to the corpus.`);
  }
  return (
    <div className="page">
      <Heading
        title="Corpus manager"
        description="A traceable source of truth for every legal citation."
        action={
          <Button variant="outline" className="h-11" onClick={() => upload.current?.click()}>
            <Upload />
            Upload TXT
          </Button>
        }
      />
      <input
        ref={upload}
        type="file"
        accept=".txt,text/plain"
        className="hidden"
        aria-label="Upload plain text provisions"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) {
            if (f.size > 2_000_000) {
              setMessage("Please upload a text file smaller than 2 MB.");
              return;
            }
            setText(await f.text());
            setMessage(
              `Loaded ${f.name}. Enter its jurisdiction and statute, then add provisions.`,
            );
          }
          e.target.value = "";
        }}
      />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <section className="panel">
          <div className="panel-heading border-b border-border">
            <h2>Add provisions</h2>
            <FileText size={17} className="text-muted-foreground" />
          </div>
          <form
            className="space-y-4 p-6"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="jurisdiction">Jurisdiction</label>
                <input
                  id="jurisdiction"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  placeholder="Country or territory"
                  required
                />
              </div>
              <div>
                <label htmlFor="statute">Statute name</label>
                <input
                  id="statute"
                  value={statute}
                  onChange={(e) => setStatute(e.target.value)}
                  placeholder="Source statute"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="provision">Exact provision text</label>
              <textarea
                id="provision"
                rows={6}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste source text. Separate provisions with a blank line."
                required
              />
            </div>
            <div>
              <label htmlFor="duty">Mandatory duty classification</label>
              <select
                id="duty"
                value={duty}
                onChange={(e) => setDuty(e.target.value as Section["duty"])}
              >
                <option value="other">Other / unclassified</option>
                <option value="localization">In-country storage / no transfer</option>
                <option value="foreign-access">Mandatory foreign personal-data access</option>
                <option value="erasure">Right to erasure</option>
                <option value="breach">Breach notification</option>
                <option value="consumer">Consumer rights</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-xs font-normal">
              <input
                type="checkbox"
                className="size-4"
                checked={sample}
                onChange={(e) => setSample(e.target.checked)}
              />
              Fictional sample — not real law
            </label>
            <Button type="submit">
              <Plus />
              Add provisions
            </Button>
            {message && (
              <p role="status" className="text-xs text-muted-foreground">
                {message}
              </p>
            )}
          </form>
        </section>
        <section className="panel self-start">
          <div className="panel-heading border-b border-border">
            <h2>Verify citation</h2>
            <CheckCheck size={18} className="text-success" />
          </div>
          <form
            className="space-y-4 p-6"
            onSubmit={(e) => {
              e.preventDefault();
              const section = sections.find((s) => s.id === sectionId);
              setVerified(!!section && verifyQuote(quote, section.text));
            }}
          >
            <div>
              <label htmlFor="verify-section">Stored section</label>
              <select
                id="verify-section"
                value={sectionId}
                onChange={(e) => {
                  setSectionId(e.target.value);
                  setVerified(null);
                }}
                required
              >
                <option value="">Select a provision</option>
                {sections.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.jurisdiction} · {s.statute} {s.section}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="quote">Quote to check</label>
              <textarea
                id="quote"
                rows={4}
                value={quote}
                onChange={(e) => {
                  setQuote(e.target.value);
                  setVerified(null);
                }}
                required
                placeholder="Paste the exact quote to verify"
              />
            </div>
            <Button variant="outline" type="submit">
              <CheckCheck />
              Verify citation
            </Button>
            {verified !== null && (
              <div
                role="status"
                className={`flex items-start gap-2 rounded-md p-4 text-xs font-semibold ${verified ? "bg-success-soft text-success" : "bg-warning-soft text-warning"}`}
              >
                {verified ? <CheckCheck size={16} /> : <AlertTriangle size={16} />}
                {verified ? "Exact-match verified" : "Unverified – Manual Review Required"}
              </div>
            )}
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Case-sensitive, exact-substring verification. A match verifies the source text, not
              its legal validity.
            </p>
          </form>
        </section>
      </div>
      <section className="panel mt-6">
        <div className="panel-heading border-b border-border">
          <div>
            <h2>
              Stored provisions <span className="ml-2 text-muted-foreground">{shown.length}</span>
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">All sample statutes are fictional.</p>
          </div>
          <div className="relative max-w-64">
            <Search size={15} className="absolute left-3 top-3.5 text-muted-foreground" />
            <input
              aria-label="Search by jurisdiction"
              className="pl-9"
              placeholder="Search jurisdiction…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        {shown.map((s) => (
          <article key={s.id} className="border-b border-border p-5 last:border-0">
            <div className="flex items-start justify-between gap-3">
              <Button
                variant="ghost"
                className="h-auto justify-start whitespace-normal p-0 text-left"
                aria-expanded={openId === s.id}
                onClick={() => setOpenId(openId === s.id ? null : s.id)}
              >
                <FileText className="shrink-0" />
                <span>
                  {s.statute} {s.section}
                  <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                    {s.jurisdiction}
                  </span>
                </span>
              </Button>
              <div className="flex items-center gap-3">
                {s.sample && (
                  <span className="pill pill-demo whitespace-normal">SAMPLE – NOT REAL LAW</span>
                )}
                {!s.sample && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Delete ${s.statute} ${s.section}`}
                    onClick={() => {
                      if (
                        window.confirm(
                          "Delete this stored provision? Existing reports retain their historical citations.",
                        )
                      )
                        setCorpus(corpus.filter((c) => c.id !== s.id));
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
            </div>
            {openId === s.id && (
              <div className="mt-4 border-l-2 border-accent-strong pl-4">
                <blockquote className="text-sm leading-relaxed">{s.text}</blockquote>
                <p className="mt-3 text-[10px] text-muted-foreground">
                  Duty: {s.duty} · Section ID: {s.id}
                </p>
              </div>
            )}
          </article>
        ))}
        {!shown.length && (
          <p className="p-10 text-center text-muted-foreground">
            No provisions found. Add or upload a source to begin.
          </p>
        )}
      </section>
    </div>
  );
}
