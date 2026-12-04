import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { sampleCorpus, DEMO_FEATURE, type Analysis, type Section } from "./model";
import { analyzeFeature } from "@/agents/feature-analysis";
import { researchRegulations } from "@/agents/regulatory-research";
import { detectConflicts } from "@/agents/conflict-detection";
import { designArchitecture } from "@/agents/compliance-architecture";
import { verifyConflicts } from "@/agents/verification";
export function createAnalysis(
  feature: string,
  corpus: Section[],
  countries: string[],
  demo: boolean,
  id: string,
  date: string,
): Analysis {
  const details = analyzeFeature(feature, countries);
  const ids = researchRegulations(corpus, countries);
  const sections = corpus.filter((s) => ids.includes(s.id));
  return {
    id,
    feature,
    date,
    sections,
    ...details,
    demo,
    conflicts: verifyConflicts(designArchitecture(detectConflicts(sections)), corpus),
  };
}
const initialHistory = [
  createAnalysis(
    DEMO_FEATURE,
    sampleCorpus,
    ["Republic of Alvaria", "Federation of Norland"],
    true,
    "demo-001",
    "2026-12-04T05:00:00Z",
  ),
];
type Store = {
  corpus: Section[];
  setCorpus: (s: Section[]) => void;
  history: Analysis[];
  addAnalysis: (a: Analysis) => void;
  demo: boolean;
  setDemo: (b: boolean) => void;
  ready: boolean;
};
const Context = createContext<Store | null>(null);
export function LexProvider({ children }: { children: ReactNode }) {
  const [corpus, setCorpus] = useState(sampleCorpus);
  const [history, setHistory] = useState(initialHistory);
  const [demo, setDemo] = useState(true);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lexforge-v1");
      if (raw) {
        const data = JSON.parse(raw) as {
          corpus?: Section[];
          history?: Analysis[];
          demo?: boolean;
        };
        if (Array.isArray(data.corpus)) setCorpus(data.corpus);
        if (Array.isArray(data.history)) setHistory(data.history);
        if (typeof data.demo === "boolean") setDemo(data.demo);
      }
    } catch {
      /* retain safe defaults */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("lexforge-v1", JSON.stringify({ corpus, history, demo }));
      } catch {
        /* storage unavailable: session remains usable */
      }
    }
  }, [corpus, history, demo, ready]);
  return (
    <Context.Provider
      value={{
        corpus,
        setCorpus,
        history,
        addAnalysis: (a) => setHistory((h) => [a, ...h]),
        demo,
        setDemo,
        ready,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useLex() {
  const value = useContext(Context);
  if (!value) throw new Error("LexProvider missing");
  return value;
}
