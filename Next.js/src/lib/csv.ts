import { HierarchyData, HierarchyNode, MetricKey } from "./hierarchy-types";

/**
 * Convert a CSV string (matching the SAP ZPS_001 pivot export format) into the
 * nested HierarchyData shape consumed by the UI. Mirrors the logic from the
 * original `script.js` so users can drop in a fresh CSV export and the
 * viewer updates instantly — matching step 4 of the SAP ZPS_001 workflow PDF:
 * "Download as a CSV and run the JSON Formatter script over it."
 *
 * The script also tolerates a JSON payload already in the hierarchy shape,
 * so users can re-upload a previously-formatted file too.
 */

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

const METRIC_COLS: MetricKey[] = [
  "BUDGET",
  "ACTUAL_COSTS",
  "COMMITMENT",
  "ASSIGNED",
  "BUDGET_AVAIL",
  "ORIGINAL_BUDGET",
];

export function csvToHierarchy(csv: string): HierarchyData {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const rowLabelIdx = headers.indexOf("Row Labels");
  const levelIdx = headers.indexOf("Level");
  const metricIdx: Partial<Record<MetricKey, number>> = {};
  METRIC_COLS.forEach((col) => {
    const idx = headers.indexOf(col);
    if (idx !== -1) metricIdx[col] = idx;
  });

  const tree: HierarchyData = [];
  let currentL1: HierarchyNode | null = null;
  let currentL2: HierarchyNode | null = null;

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    const name = rowLabelIdx !== -1 ? row[rowLabelIdx] : row[0];
    const rawLevel = levelIdx !== -1 ? row[levelIdx] : "";
    if (!name || !rawLevel || name.toLowerCase().includes("total")) continue;

    const level = Math.floor(parseFloat(rawLevel));
    const metrics: Record<MetricKey, number> = {
      BUDGET: 0,
      ACTUAL_COSTS: 0,
      COMMITMENT: 0,
      ASSIGNED: 0,
      BUDGET_AVAIL: 0,
      ORIGINAL_BUDGET: 0,
    };
    for (const col of METRIC_COLS) {
      const idx = metricIdx[col];
      if (idx === undefined) continue;
      const rawVal = (row[idx] || "").replace(/[^0-9.-]/g, "");
      metrics[col] = rawVal ? parseFloat(rawVal) : 0;
    }

    if (level === 1) {
      currentL1 = { name, level: 1, ...metrics, children: [] };
      tree.push(currentL1);
      currentL2 = null;
    } else if (level === 2) {
      currentL2 = { name, level: 2, ...metrics, children: [] };
      currentL1?.children?.push(currentL2);
    } else if (level >= 3) {
      const nodeL3: HierarchyNode = { name, level: 3, ...metrics };
      if (currentL2) {
        currentL2.children = currentL2.children ?? [];
        currentL2.children.push(nodeL3);
      } else if (currentL1) {
        currentL1.children = currentL1.children ?? [];
        currentL1.children.push(nodeL3);
      }
    }
  }
  return tree;
}

export function isHierarchyData(value: unknown): value is HierarchyData {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.name === "string" &&
      typeof item.level === "number"
  );
}

/** Accept either a CSV string or a JSON payload. Returns null on failure. */
export function parseUploadedFile(content: string): HierarchyData | null {
  const trimmed = content.trim();
  if (!trimmed) return null;

  // Try JSON first (fast path — looks like an array)
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr: unknown = Array.isArray(parsed) ? parsed : [parsed];
      if (isHierarchyData(arr)) return arr as HierarchyData;
    } catch {
      /* fall through to CSV */
    }
  }
  // Otherwise treat as CSV
  try {
    return csvToHierarchy(trimmed);
  } catch {
    return null;
  }
}
