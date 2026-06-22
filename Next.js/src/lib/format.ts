import {
  HierarchyNode,
  HierarchyData,
  MetricKey,
  METRIC_KEYS,
} from "./hierarchy-types";

/**
 * Format a number in Indian Lakhs / Crores style grouping (uses en-IN).
 * Returns "-" for zero values to keep the table scannable, mirroring the
 * original SAP hierarchy viewer.
 */
export function formatINR(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "0";
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);
}

/** Compact notation — 5,644,512,495 → "₹564.5 Cr". Useful for cards. */
export function formatCompactINR(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "₹0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "0" : "";
  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (abs >= 1_00_000) {
    return `${sign}₹${(abs / 1_00_000).toFixed(2)} L`;
  }
  if (abs >= 1_000) {
    return `${sign}₹${(abs / 1_000).toFixed(1)} K`;
  }
  return `${sign}₹${abs.toFixed(0)}`;
}

/** Plain grouping for charts / tables that want clean numeric ticks. */
export function formatNumber(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "0";
  return new Intl.NumberFormat("en-IN").format(value);
}

export function formatPercent(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "0";
  return `${value.toFixed(digits)}%`;
}

/** Utilization = ASSIGNED / BUDGET. Returns 0 when BUDGET is 0. */
export function utilization(
  node: Pick<HierarchyNode, "ASSIGNED" | "BUDGET">,
): number {
  if (!node.BUDGET) return 0;
  return (node.ASSIGNED / node.BUDGET) * 100;
}

/** A node is "spent" when assigned ≥ budget (or budget is 0 and assigned > 0). */
export function isOverBudget(
  node: Pick<HierarchyNode, "ASSIGNED" | "BUDGET">,
): boolean {
  return node.BUDGET > 0 && node.ASSIGNED > node.BUDGET;
}

/**
 * Recursively sum a metric across a node and all its descendants.
 * Used for the "verified total" badge on parent rows.
 */
/**
 * Recursively sum a metric across a node and all its descendants.
 * NOTE: In the SAP ZPS_001 hierarchy, parent values ALREADY include their
 * children's values (L1 = sum of L2 = sum of L3). So for project-level
 * totals, use `l1Sum` / `l1Totals` instead — recursive summation would
 * double/triple-count.
 *
 * `subtreeSum` is retained for cases where you genuinely need
 * "node + all descendants" (e.g. verifying data integrity).
 */
export function subtreeSum(node: HierarchyNode, key: MetricKey): number {
  let total = node[key] || 0;
  for (const child of node.children ?? []) {
    total += subtreeSum(child, key);
  }
  return total;
}

/**
 * Sum a metric across ONLY the L1 (top-level) nodes. Since each L1 value
 * already aggregates its L2/L3 descendants, this gives the correct
 * project-level total without double-counting.
 */
export function l1Sum(tree: HierarchyData, key: MetricKey): number {
  return tree.reduce((acc, node) => acc + (node[key] || 0), 0);
}

/** Recursive tree sum — kept for backwards compatibility but should NOT be
 *  used for project totals on this dataset (use `l1Sum` instead). */
export function treeSum(tree: HierarchyData, key: MetricKey): number {
  return tree.reduce((acc, node) => acc + subtreeSum(node, key), 0);
}

/** Flatten the tree to a list with ancestry breadcrumbs for search. */
export interface FlatRow {
  node: HierarchyNode;
  path: string[];
  hasChildren: boolean;
}

export function flattenTree(tree: HierarchyData): FlatRow[] {
  const rows: FlatRow[] = [];
  const walk = (node: HierarchyNode, path: string[]) => {
    rows.push({
      node,
      path,
      hasChildren: !!node.children && node.children.length > 0,
    });
    for (const child of node.children ?? []) {
      walk(child, [...path, node.name]);
    }
  };
  for (const root of tree) walk(root, []);
  return rows;
}

/** Count nodes at each level across the whole tree. */
export function countByLevel(tree: HierarchyData): {
  l1: number;
  l2: number;
  l3: number;
} {
  let l1 = 0,
    l2 = 0,
    l3 = 0;
  for (const a of tree) {
    l1 += 1;
    for (const b of a.children ?? []) {
      l2 += 1;
      if (b.children) l3 += b.children.length;
    }
  }
  return { l1, l2, l3 };
}

/**
 * All six metric totals for the dashboard, computed from L1 nodes only.
 * L1 values already aggregate their L2/L3 descendants, so summing L1
 * gives the correct project total without double-counting.
 */
export function totals(tree: HierarchyData) {
  const out: Record<MetricKey, number> = {
    BUDGET: 0,
    ACTUAL_COSTS: 0,
    COMMITMENT: 0,
    ASSIGNED: 0,
    BUDGET_AVAIL: 0,
    ORIGINAL_BUDGET: 0,
  };
  for (const key of METRIC_KEYS) out[key] = l1Sum(tree, key);
  return out;
}

/**
 * L1 accent palette for the donut chart — 8 clearly distinguishable warm
 * jewel & earth tones. Maroon + gold lead (brand anchors), then forest
 * green, brick, copper, chocolate, plum, and light gold to give each L1
 * group a unique, instantly-recognizable slice. No blue/indigo per
 * project styling guidance.
 */
export function pickAccent(index: number): string {
  const palette = [
    "#901040", // maroon (brand)
    "#c09050", // gold (brand)
    "#2d6a4f", // forest green
    "#8b3a3a", // brick red
    "#a8704c", // copper
    "#6b4226", // chocolate
    "#7a5c8a", // muted plum
    "#d4a76a", // light gold
  ];
  return palette[index % palette.length];
}
