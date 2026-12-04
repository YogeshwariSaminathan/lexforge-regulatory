export const DISCLAIMER =
  "LexForge provides AI-assisted compliance-engineering drafts for informational and technical planning purposes only. It does not provide formal legal advice or replace qualified legal counsel. All legal interpretations and proposed solutions require review by qualified legal professionals.";
export const DEMO_FEATURE = "Global user analytics with cloud backup";
export type Section = {
  id: string;
  jurisdiction: string;
  statute: string;
  section: string;
  text: string;
  sample: boolean;
  duty: "localization" | "foreign-access" | "erasure" | "breach" | "consumer" | "other";
};
export type Conflict = {
  id: string;
  a: Section;
  b: Section;
  nature: string;
  severity: "High" | "Medium" | "Low";
  explanation: string;
  resolution: string;
  verified: boolean;
  status: string;
};
export type Analysis = {
  id: string;
  feature: string;
  date: string;
  sections: Section[];
  conflicts: Conflict[];
  countries: string[];
  categories: string[];
  activities: string[];
  demo: boolean;
};
export const sampleCorpus: Section[] = [
  {
    id: "ALV-12",
    jurisdiction: "Republic of Alvaria",
    statute: "Data Sovereignty Act",
    section: "§ 12",
    text: "Personal data must be stored within the territory of the Republic of Alvaria. Transfer of personal data outside the territory is prohibited.",
    sample: true,
    duty: "localization",
  },
  {
    id: "NOR-8",
    jurisdiction: "Federation of Norland",
    statute: "Regulatory Audit Act",
    section: "§ 8",
    text: "The regulator must be granted access to the personal data from abroad for the purpose of mandatory regulatory audits.",
    sample: true,
    duty: "foreign-access",
  },
  {
    id: "ALV-19",
    jurisdiction: "Republic of Alvaria",
    statute: "Data Sovereignty Act",
    section: "§ 19",
    text: "Individuals have the right to erasure of their personal data. A valid erasure request must be honored in every storage region, including all backups.",
    sample: true,
    duty: "erasure",
  },
  {
    id: "NOR-14",
    jurisdiction: "Federation of Norland",
    statute: "Consumer Data Protection Act",
    section: "§ 14",
    text: "A personal data breach must be reported to the regulator within 72 hours of discovery. Consumers retain the right to access and correct their personal data.",
    sample: true,
    duty: "breach",
  },
];
export function verifyQuote(quote: string, text: string) {
  return quote.trim().length > 0 && text.includes(quote);
}
export const architectureProposal =
  "Regional storage per country; audit-log-only sharing with no personal data; role-based access; erasure honored in all regions and backups; breach notification within 72 hours; consumer access and correction rights preserved.";
