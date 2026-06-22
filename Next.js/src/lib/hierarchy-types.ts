// Type definitions for the SAP ZPS_001 financial hierarchy.
// The data is a 3-level tree (L1 -> L2 -> L3) of budget/cost categories,
// each carrying six numeric metrics.

export type MetricKey =
  | "BUDGET"
  | "ACTUAL_COSTS"
  | "COMMITMENT"
  | "ASSIGNED"
  | "BUDGET_AVAIL"
  | "ORIGINAL_BUDGET";

export interface HierarchyNode {
  name: string;
  level: 1 | 2 | 3;
  BUDGET: number;
  ACTUAL_COSTS: number;
  COMMITMENT: number;
  ASSIGNED: number;
  BUDGET_AVAIL: number;
  ORIGINAL_BUDGET: number;
  children?: HierarchyNode[];
}

export type HierarchyData = HierarchyNode[];

export const METRIC_KEYS: MetricKey[] = [
  "BUDGET",
  "ACTUAL_COSTS",
  "COMMITMENT",
  "ASSIGNED",
  "BUDGET_AVAIL",
  "ORIGINAL_BUDGET",
];

// Short labels — C-suite prefers scannable words, not paragraphs.
export const METRIC_LABELS: Record<MetricKey, string> = {
  BUDGET: "Budget",
  ACTUAL_COSTS: "Actuals",
  COMMITMENT: "Commitment",
  ASSIGNED: "Assigned",
  BUDGET_AVAIL: "Available",
  ORIGINAL_BUDGET: "Original",
};

export const METRIC_SHORT: Record<MetricKey, string> = {
  BUDGET: "Budget",
  ACTUAL_COSTS: "Actuals",
  COMMITMENT: "Commitment",
  ASSIGNED: "Assigned",
  BUDGET_AVAIL: "Available",
  ORIGINAL_BUDGET: "Original",
};

export const METRIC_DESCRIPTIONS: Record<MetricKey, string> = {
  BUDGET: "Approved budget for this category.",
  ACTUAL_COSTS: "Spend posted to date.",
  COMMITMENT: "PO & contract commitments pending invoice.",
  ASSIGNED: "Actuals + commitments — total earmarked.",
  BUDGET_AVAIL: "Budget remaining after assigned.",
  ORIGINAL_BUDGET: "Baseline at project initiation.",
};

// Brand-aligned accent system — maroon for headline metric (Budget),
// gold for the marquee accent (Available), warm neutrals elsewhere.
export const METRIC_ACCENTS: Record<
  MetricKey,
  { text: string; bg: string; ring: string; chart: string }
> = {
  BUDGET: {
    text: "text-[#901040] dark:text-[#e08aa0]",
    bg: "bg-[#f5e6ec] dark:bg-[#3d1a26]",
    ring: "ring-[#e8c8d4] dark:ring-[#5a2538]",
    chart: "#901040",
  },
  ACTUAL_COSTS: {
    text: "text-[#a02838] dark:text-[#e8a0a8]",
    bg: "bg-[#fbeaec] dark:bg-[#3a1a1d]",
    ring: "ring-[#ecc8cb] dark:ring-[#5a2a2d]",
    chart: "#a02838",
  },
  COMMITMENT: {
    text: "text-[#8a6d52] dark:text-[#d4b896]",
    bg: "bg-[#f5ece0] dark:bg-[#2a2014]",
    ring: "ring-[#e0d2bc] dark:ring-[#4a3a28]",
    chart: "#8a6d52",
  },
  ASSIGNED: {
    text: "text-[#6b5d63] dark:text-[#b8a8b0]",
    bg: "bg-[#f0ecf0] dark:bg-[#251f24]",
    ring: "ring-[#d8ccd4] dark:ring-[#3a323e]",
    chart: "#6b5d63",
  },
  BUDGET_AVAIL: {
    text: "text-[#a87534] dark:text-[#e0c890]",
    bg: "bg-[#f7ecd9] dark:bg-[#2a2014]",
    ring: "ring-[#ecd8b0] dark:ring-[#4a3818]",
    chart: "#c09050",
  },
  ORIGINAL_BUDGET: {
    text: "text-[#7a6f5d] dark:text-[#b8ad9a]",
    bg: "bg-[#f4f0e8] dark:bg-[#252018]",
    ring: "ring-[#e0d8c4] dark:ring-[#3a3228]",
    chart: "#b89a7e",
  },
};
