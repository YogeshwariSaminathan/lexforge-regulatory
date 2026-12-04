export function analyzeFeature(feature: string, countries: string[]) {
  const text = feature.toLowerCase();
  return {
    countries,
    categories: text.includes("analytics")
      ? ["Personal data", "Usage analytics", "Device identifiers"]
      : ["Personal data"],
    activities: [
      "Processing",
      ...(text.includes("backup") ? ["Cloud backup"] : []),
      ...(text.includes("analytics") ? ["Analytics"] : []),
    ],
  };
}
