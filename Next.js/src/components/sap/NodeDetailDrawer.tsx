"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  HierarchyNode,
  METRIC_KEYS,
  METRIC_LABELS,
  METRIC_ACCENTS,
  METRIC_DESCRIPTIONS,
} from "@/lib/hierarchy-types";
import {
  formatINR,
  formatCompactINR,
  formatPercent,
  utilization,
  isOverBudget,
} from "@/lib/format";
import { ChevronRight, AlertTriangle, ArrowUpRight } from "lucide-react";

interface NodeDetailDrawerProps {
  node: HierarchyNode | null;
  treeBudgetTotal?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  path?: string[];
  onSelectChild?: (node: HierarchyNode) => void;
}

export function NodeDetailDrawer({
  node,
  treeBudgetTotal = 0,
  open,
  onOpenChange,
  path,
  onSelectChild,
}: NodeDetailDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        data-lenis-prevent
        className="w-full overflow-y-auto border-l border-border bg-background sm:max-w-md lg:max-w-lg"
      >
        <AnimatePresence mode="wait">
          {node && (
            <motion.div
              key={node.name + node.level}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
            >
              <SheetHeader className="text-left">
                {path && path.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 text-[11px] text-muted-foreground">
                    {path.map((p, i) => (
                      <span key={i} className="inline-flex items-center gap-1">
                        <span className="max-w-[140px] truncate">{p}</span>
                        {i < path.length - 1 && (
                          <ChevronRight className="h-3 w-3 opacity-50" />
                        )}
                      </span>
                    ))}
                  </div>
                )}
                <SheetTitle className="flex items-center gap-2 text-xl">
                  {node.name}
                  <Badge
                    variant="outline"
                    className="border-[#c09050]/40 bg-[#f7ecd9] font-mono text-[10px] uppercase tracking-wide text-[#a87534] dark:bg-[#2a2014] dark:text-[#d4a76a]"
                  >
                    L{node.level}
                  </Badge>
                  {isOverBudget(node) && (
                    <Badge
                      className="gap-1 bg-[#a02838] text-[10px] font-semibold text-white hover:bg-[#a02838]"
                    >
                      <AlertTriangle className="h-3 w-3" />
                      Over budget
                    </Badge>
                  )}
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Details for {node.name}.
                </SheetDescription>
              </SheetHeader>

              <DrawerBody
                node={node}
                treeBudgetTotal={treeBudgetTotal}
                onSelectChild={onSelectChild}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}

function DrawerBody({
  node,
  treeBudgetTotal,
  onSelectChild,
}: {
  node: HierarchyNode;
  treeBudgetTotal: number;
  onSelectChild?: (n: HierarchyNode) => void;
}) {
  const util = utilization(node);
  const over = isOverBudget(node);
  const shareOfProject = treeBudgetTotal
    ? (node.BUDGET / treeBudgetTotal) * 100
    : 0;
  const children = node.children ?? [];

  return (
    <div className="space-y-5 px-5 pb-8 pt-3">
      {/* Hero utilization — brand gradient */}
      <div className="overflow-hidden rounded-xl border border-border bg-gradient-to-br from-[#faf5f7] to-[#faf6ed] p-5 shadow-volumetric-sm dark:from-[#231218] dark:to-[#1f1a12]">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Utilization
          </span>
          <span
            className={`font-mono text-3xl font-semibold tabular-nums ${
              over
                ? "text-[#a02838] dark:text-[#e8a0a8]"
                : "text-[#901040] dark:text-[#e08aa0]"
            }`}
          >
            {formatPercent(util, 1)}
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-foreground/5">
          <motion.div
            className={over ? "h-full bg-[#a02838]" : "h-full bg-[#901040] dark:bg-[#c8364a]"}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, util)}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-[11.5px] text-muted-foreground">
          <span>
            Assigned{" "}
            <span className="font-mono font-medium text-foreground/80">
              {formatCompactINR(node.ASSIGNED)}
            </span>
          </span>
          <span>
            Budget{" "}
            <span className="font-mono font-medium text-foreground/80">
              {formatCompactINR(node.BUDGET)}
            </span>
          </span>
        </div>
      </div>

      {/* Share of project */}
      <div className="grid grid-cols-1 gap-2">
        <StatRow
          label="Share of project budget"
          value={formatPercent(shareOfProject, 1)}
        />
      </div>

      <Separator className="bg-border/60" />

      {/* All 6 metrics */}
      <div className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          All metrics
        </h3>
        <div className="space-y-1.5">
          {METRIC_KEYS.map((k) => {
            const accent = METRIC_ACCENTS[k];
            const v = node[k];
            return (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex items-center justify-between gap-3 rounded-lg ring-1 ${accent.ring} ${accent.bg} px-3.5 py-2.5`}
              >
                <div className="min-w-0">
                  <p className={`text-[12.5px] font-semibold ${accent.text}`}>
                    {METRIC_LABELS[k]}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-muted-foreground">
                    {METRIC_DESCRIPTIONS[k]}
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {formatINR(v)}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Children mini-list */}
      {children.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {children.length} children
            </h3>
          </div>
          <div data-lenis-prevent className="max-h-72 overflow-y-auto rounded-lg border border-border bg-card">
            {children
              .slice()
              .sort((a, b) => b.BUDGET - a.BUDGET)
              .map((c, i) => {
                const childUtil = utilization(c);
                const childOver = isOverBudget(c);
                return (
                  <button
                    key={`${c.name}-${i}`}
                    onClick={() => onSelectChild?.(c)}
                    className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-border/40 px-3.5 py-2.5 text-left transition-colors last:border-b-0 hover:bg-muted/50"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[12.5px] font-medium">
                        {c.name}
                      </div>
                      <div className="text-[10.5px] text-muted-foreground">
                        <span className="font-mono">{formatCompactINR(c.BUDGET)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9.5px] uppercase tracking-wider text-muted-foreground">
                        Util
                      </div>
                      <div
                        className={`font-mono text-[12px] font-semibold tabular-nums ${
                          childOver
                            ? "text-[#a02838] dark:text-[#e8a0a8]"
                            : "text-foreground"
                        }`}
                      >
                        {formatPercent(childUtil, 0)}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Mini budget vs assigned bar chart for children */}
      {children.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Budget vs assigned
          </h3>
          <div className="space-y-2 rounded-lg border border-border bg-card p-3.5">
            {children
              .slice()
              .sort((a, b) => b.BUDGET - a.BUDGET)
              .slice(0, 6)
              .map((c, i) => {
                // The parent's BUDGET already includes its children's values,
                // so we divide by node.BUDGET directly (no recursive sum).
                const budgetPct = node.BUDGET
                  ? (c.BUDGET / node.BUDGET) * 100
                  : 0;
                const assignedPct = c.BUDGET
                  ? Math.min(100, (c.ASSIGNED / c.BUDGET) * 100)
                  : 0;
                return (
                  <div key={i} className="space-y-1">
                    <div className="flex items-baseline justify-between text-[11px]">
                      <span className="truncate text-foreground/90">{c.name}</span>
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {formatCompactINR(c.BUDGET)}
                      </span>
                    </div>
                    <div className="relative h-2 w-full overflow-hidden rounded-full bg-foreground/5">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-[#901040]/30 dark:bg-[#c8364a]/30"
                        initial={{ width: 0 }}
                        animate={{ width: `${budgetPct}%` }}
                        transition={{ duration: 0.6, delay: i * 0.05 }}
                      />
                      <motion.div
                        className={`absolute inset-y-0 left-0 ${
                          isOverBudget(c) ? "bg-[#a02838]" : "bg-[#c09050]"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${assignedPct}%` }}
                        transition={{ duration: 0.6, delay: i * 0.05 + 0.1 }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-2.5">
      <span className="text-[11.5px] text-muted-foreground">{label}</span>
      <span className="font-mono text-[13px] font-semibold tabular-nums text-foreground">
        {value}
      </span>
    </div>
  );
}
