"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { HierarchyData, HierarchyNode } from "@/lib/hierarchy-types";
import { l1Sum, countByLevel, flattenTree } from "@/lib/format";
import { KpiCards } from "./KpiCards";
import { BudgetChart } from "./BudgetChart";
import { HierarchyTree } from "./HierarchyTree";
import { NodeDetailDrawer } from "./NodeDetailDrawer";
import { SearchBar } from "./SearchBar";
import { Toolbar } from "./Toolbar";
import { BrandHeader } from "./BrandHeader";
import { LoadingState } from "./LoadingState";
import { AmbientBackground } from "./AmbientBackground";
import { useGsapEntrance } from "./useGsap";

export function HierarchyExplorer() {
  const [data, setData] = useState<HierarchyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandAll, setExpandAll] = useState(false);
  const [selected, setSelected] = useState<HierarchyNode | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPath, setSelectedPath] = useState<string[] | undefined>(
    undefined,
  );
  const { resolvedTheme } = useTheme();

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/sap-hierarchy-prod/api/hierarchy", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json.data as HierarchyData);
    } catch (e) {
      console.error("Failed to load hierarchy:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const counts = useMemo(
    () => (data ? countByLevel(data) : { l1: 0, l2: 0, l3: 0 }),
    [data],
  );
  const totalBudget = useMemo(() => (data ? l1Sum(data, "BUDGET") : 0), [data]);

  const flatRows = useMemo(() => (data ? flattenTree(data) : []), [data]);
  const matchCount = useMemo(() => {
    if (!search.trim()) return undefined;
    const q = search.trim().toLowerCase();
    return flatRows.filter((r) => r.node.name.toLowerCase().includes(q)).length;
  }, [search, flatRows]);

  // Default-expand the largest L1 so the page is alive on first paint.
  const defaultExpanded = useMemo(() => {
    if (!data || data.length === 0) return [];
    const largest = [...data].sort((a, b) => b.BUDGET - a.BUDGET)[0];
    return [largest.name];
  }, [data]);

  const onSelect = useCallback(
    (node: HierarchyNode) => {
      const path = findPath(data ?? [], node.name);
      setSelected(node);
      setSelectedPath(path);
      setDrawerOpen(true);
    },
    [data],
  );

  const onSelectChild = useCallback(
    (child: HierarchyNode) => {
      const parent = selected?.name;
      const path = parent
        ? [...(selectedPath ?? []), parent]
        : findPath(data ?? [], child.name)?.slice(0, -1);
      setSelected(child);
      setSelectedPath(path);
    },
    [selected, selectedPath, data],
  );

  // GSAP entrance refs — staggered fade-rise on mount.
  const headerRef = useGsapEntrance<HTMLDivElement>({ duration: 0.6, y: 16 });
  const kpiRef = useGsapEntrance<HTMLDivElement>({
    stagger: 0.06,
    duration: 0.7,
    y: 28,
    delay: 0.1,
  });
  const chartRef = useGsapEntrance<HTMLDivElement>({
    stagger: 0.12,
    duration: 0.8,
    y: 36,
    delay: 0.25,
  });
  const treeRef = useGsapEntrance<HTMLDivElement>({
    duration: 0.8,
    y: 40,
    delay: 0.4,
  });

  if (loading || !data) {
    return (
      <>
        <BrandHeader />
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
          <LoadingState />
        </div>
      </>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* WebGL ambient background — fixed, behind everything */}
      <AmbientBackground dark={resolvedTheme === "dark"} />

      <BrandHeader />

      <main className="relative mx-auto w-full max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Title strip */}
        <section
          ref={headerRef}
          className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div data-gsap-item>
            <h1 className="text-[22px] font-semibold tracking-tight text-foreground sm:text-[26px]">
              Maitri Park Budget Explorer
            </h1>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">
              {counts.l1} major groups · {counts.l2} sub-categories ·{" "}
              {counts.l3} line items
            </p>
          </div>
        </section>

        {/* KPIs */}
        <section ref={kpiRef}>
          <KpiCards data={data} />
        </section>

        {/* Charts */}
        <section ref={chartRef}>
          <BudgetChart data={data} onSelect={onSelect} />
        </section>

        {/* Tree */}
        <section ref={treeRef} className="space-y-3" data-gsap-item>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
              Hierarchy
            </h2>
            <div className="flex items-center gap-2">
              <SearchBar
                value={search}
                onChange={setSearch}
                matchCount={matchCount}
              />
              <Toolbar
                expandAll={expandAll}
                onExpandAll={() => setExpandAll(true)}
                onCollapseAll={() => setExpandAll(false)}
              />
            </div>
          </div>

          <HierarchyTree
            data={data}
            defaultExpanded={defaultExpanded}
            searchQuery={search}
            expandAll={expandAll || !!search.trim()}
            onSelect={onSelect}
            selectedName={selected?.name ?? null}
          />
        </section>

        {/* Minimal footer */}
        <FooterStrip />
      </main>

      {/* Slide-in detail drawer */}
      <NodeDetailDrawer
        node={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        treeBudgetTotal={totalBudget}
        path={selectedPath}
        onSelectChild={onSelectChild}
      />
    </div>
  );
}

function FooterStrip() {
  return (
    <footer className="mt-10 flex items-center justify-between border-t border-border pt-5">
      <img
        src="/sap-hierarchy/hoh-footer-logo.webp"
        alt="House of Hiranandani"
        className="h-7 w-auto opacity-80"
      />
      <span className="text-[10.5px] uppercase tracking-wider text-muted-foreground">
        Confidential · Internal use only
      </span>
    </footer>
  );
}

function findPath(tree: HierarchyData, name: string): string[] | undefined {
  const walk = (node: HierarchyNode, acc: string[]): string[] | undefined => {
    if (node.name === name) return acc;
    for (const c of node.children ?? []) {
      const found = walk(c, [...acc, node.name]);
      if (found) return found;
    }
    return undefined;
  };
  for (const root of tree) {
    const found = walk(root, []);
    if (found) return found;
  }
  return undefined;
}
