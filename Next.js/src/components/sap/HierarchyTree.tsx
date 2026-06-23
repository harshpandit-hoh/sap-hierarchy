"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { HierarchyData, HierarchyNode, METRIC_KEYS, METRIC_LABELS } from "@/lib/hierarchy-types";
import { formatINR, isOverBudget } from "@/lib/format";
import { cn } from "@/lib/utils";

interface HierarchyTreeProps {
  data: HierarchyData;
  defaultExpanded?: string[];
  searchQuery?: string;
  expandAll?: boolean;
  onSelect?: (node: HierarchyNode) => void;
  selectedName?: string | null;
}

const METRIC_COLS = METRIC_KEYS;

export function HierarchyTree({
  data,
  defaultExpanded = [],
  searchQuery = "",
  expandAll = false,
  onSelect,
  selectedName,
}: HierarchyTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded));
  const isExpanded = (path: string) => expandAll || expanded.has(path);

  const toggle = (path: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const visiblePaths = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.trim().toLowerCase();
    const visible = new Set<string>();
    const walk = (
      node: HierarchyNode,
      path: string,
      ancestorPaths: string[]
    ): boolean => {
      let childMatched = false;
      for (const child of node.children ?? []) {
        const childPath = `${path}/${child.name}`;
        if (walk(child, childPath, [...ancestorPaths, path])) childMatched = true;
      }
      const selfMatched = node.name.toLowerCase().includes(q);
      if (selfMatched || childMatched) {
        visible.add(path);
        ancestorPaths.forEach((p) => visible.add(p));
        return true;
      }
      return false;
    };
    for (const root of data) walk(root, root.name, []);
    return visible;
  }, [searchQuery, data]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border glass-surface shadow-volumetric">
      {/* Horizontal scroll wrapper — lets the 7-column grid scroll
          sideways on narrow screens (tablets, phones, small laptops)
          without clipping the metric columns. overflow-hidden on the
          parent clips the inner content to the rounded corners. */}
      <div
        className="overflow-x-auto overflow-y-hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {/* Inner container — dynamically resizable:
            - w-full: fills 100% of the parent on desktop (table stretches to full width)
            - min-w-max: on mobile, grows to the grid's natural content width so
              the table scrolls horizontally instead of squishing columns.
            Together these make the table fill available space on wide screens
            and scroll on narrow screens, with colored backgrounds always
            extending to the full table width. */}
        <div className="w-full min-w-max">
          {/* Header — matches the original index.html (#ebedf0 background) */}
          <div className="grid w-full grid-cols-[minmax(280px,3fr)_repeat(6,minmax(110px,1.2fr))] items-center gap-2 border-b border-border bg-[#ebedf0] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.5px] text-[#4a5568] dark:bg-[#2a2a2a] dark:text-[#a0a0a0]">
            <div>Category</div>
            {METRIC_COLS.map((k) => (
              <div key={k} className="text-right">
                {METRIC_LABELS[k]}
              </div>
            ))}
          </div>

          <div className="divide-y divide-border/40">
            <AnimatePresence initial={false}>
          {data.map((node, i) => (
            <TreeRow
              key={`${node.name}-${i}`}
              node={node}
              path={node.name}
              depth={0}
              isExpanded={isExpanded}
              onToggle={toggle}
              onSelect={onSelect}
              selectedName={selectedName}
              visiblePaths={visiblePaths}
              indexInParent={i}
            />
          ))}
        </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TreeRowProps {
  node: HierarchyNode;
  path: string;
  depth: number;
  isExpanded: (path: string) => boolean;
  onToggle: (path: string) => void;
  onSelect?: (node: HierarchyNode) => void;
  selectedName?: string | null;
  visiblePaths: Set<string> | null;
  indexInParent: number;
}

function TreeRow({
  node,
  path,
  depth,
  isExpanded,
  onToggle,
  onSelect,
  selectedName,
  visiblePaths,
  indexInParent,
}: TreeRowProps) {
  if (visiblePaths && !visiblePaths.has(path)) return null;

  const hasChildren = !!node.children && node.children.length > 0;
  const open = isExpanded(path);
  const over = isOverBudget(node);
  const isSelected = selectedName === node.name;

  // Level treatment — matches the original SAP ZPS_001 index.html color
  // coding exactly: peach for L1, cream for L2, white for L3. The distinct
  // colors make the hierarchy scannable at a glance, which a single-color
  // scheme cannot. Dark mode uses deeper variants of the same hues.
  const levelStyles = [
    {
      // L1 — peach (#f8cbad / #c65911) per original index.html
      row: cn(
        "bg-[#f8cbad] text-[#c65911] dark:bg-[#5a3a28] dark:text-[#f0c8a8]",
        "hover:brightness-97 dark:hover:bg-[#6a4530]"
      ),
      label: "text-[14px] font-semibold",
      caret: "text-[#c65911] dark:text-[#f0c8a8]",
      chip:
        "bg-[#f4b084] text-[#c65911] dark:bg-[#3a2818] dark:text-[#f0c8a8]",
      dot: "#c65911",
      border: "border-[#f4b084] dark:border-[#5a3a28]",
    },
    {
      // L2 — cream (#fff2cc / #7f6000) per original index.html
      row: cn(
        "bg-[#fff2cc] text-[#7f6000] dark:bg-[#4a4020] dark:text-[#f0e0a0]",
        "hover:brightness-96 dark:hover:bg-[#5a5030]"
      ),
      label: "text-[13px] font-medium",
      caret: "text-[#7f6000] dark:text-[#f0e0a0]",
      chip:
        "bg-[#ffe699] text-[#7f6000] dark:bg-[#3a3018] dark:text-[#f0e0a0]",
      dot: "#7f6000",
      border: "border-[#ffe699] dark:border-[#4a4020]",
    },
    {
      // L3 — white (#ffffff / #333333) per original index.html
      row: cn(
        "bg-white text-[#333333] dark:bg-card dark:text-foreground/90",
        "hover:bg-[#f8f8f8] dark:hover:bg-muted/30"
      ),
      label: "text-[12.5px] font-normal",
      caret: "text-[#666666] dark:text-muted-foreground",
      chip:
        "bg-[#f0f0f0] text-[#333333] dark:bg-muted dark:text-muted-foreground",
      dot: "#666666",
      border: "border-[#f0f0f0] dark:border-border",
    },
  ];
  const style = levelStyles[depth] ?? levelStyles[2];

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) onToggle(path);
  };
  const select = () => onSelect?.(node);

  return (
    <motion.div
      key={path}
      initial={{ opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(indexInParent * 0.012, 0.1) }}
    >
      <div
        role="row"
        tabIndex={0}
        onClick={select}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select();
          }
        }}
        className={cn(
          "group grid w-full cursor-pointer grid-cols-[minmax(280px,3fr)_repeat(6,minmax(110px,1.2fr))] items-center gap-2 px-5 py-3 outline-none transition-colors",
          "focus-visible:ring-2 focus-visible:ring-[#c09050]/60",
          style.row,
          isSelected && "ring-2 ring-inset ring-[#901040]/40"
        )}
      >
        {/* Label column */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label={open ? "Collapse" : "Expand"}
            onClick={toggle}
            disabled={!hasChildren}
            className={cn(
              "grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all",
              hasChildren
                ? cn(
                    "cursor-pointer border-current/30 bg-current/5",
                    "hover:bg-current/15 hover:border-current/50 hover:shadow-sm",
                    "active:scale-90"
                  )
                : "pointer-events-none border-transparent opacity-0"
            )}
          >
            <motion.span
              animate={{ rotate: open ? 135 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="flex items-center justify-center"
            >
              <Plus className={cn("h-3.5 w-3.5", style.caret)} strokeWidth={2.5} />
            </motion.span>
          </button>
          <div
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: style.dot }}
            aria-hidden
          />
          <span
            className={cn("truncate", style.label)}
            style={{ paddingLeft: 0 }}
            title={node.name}
          >
            {node.name}
          </span>
          {hasChildren && (
            <span
              className={cn(
                "ml-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold tabular-nums",
                style.chip
              )}
            >
              {node.children?.length}
            </span>
          )}
          {over && (
            <span className="ml-1 rounded-full bg-[#fbeaec] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#a02838] dark:bg-[#3a1a1d] dark:text-[#e8a0a8]">
              Over
            </span>
          )}
        </div>

        {/* Metric cells — inherit the row's text color per the original
            index.html. Zeros render as "0.00" so single-digit values
            have enough visual weight to be clearly visible at a glance. */}
        {METRIC_COLS.map((k) => {
          const v = node[k];
          return (
            <div
              key={k}
              className="text-right font-mono text-[12.5px] tabular-nums text-current"
            >
              {v === 0 ? "0.00" : formatINR(v)}
            </div>
          );
        })}
      </div>

      {/* Children (animated) */}
      <AnimatePresence initial={false}>
        {hasChildren && open && (
          <motion.div
            key="children"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {node.children!.map((child, idx) => (
              <TreeRow
                key={`${child.name}-${idx}`}
                node={child}
                path={`${path}/${child.name}`}
                depth={depth + 1}
                isExpanded={isExpanded}
                onToggle={onToggle}
                onSelect={onSelect}
                selectedName={selectedName}
                visiblePaths={visiblePaths}
                indexInParent={idx}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
