import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { HierarchyData } from "@/lib/hierarchy-types";

/**
 * GET /api/hierarchy
 * Returns the current SAP ZPS_001 hierarchy payload.
 *
 * The data lives in `public/hierarchy.json`. To refresh it, replace that file
 * with the latest export from your SAP ZPS_001 pivot (see the workflow PDF)
 * and the next request will pick up the new data automatically.
 */
export async function GET() {
  const file = path.join(process.cwd(), "public", "hierarchy.json");
  const raw = await fs.readFile(file, "utf-8");
  const data = JSON.parse(raw) as HierarchyData;
  return NextResponse.json({ data });
}
