"use client";

import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useMemo } from "react";
import { HierarchyData, HierarchyNode } from "@/lib/hierarchy-types";
import { formatCompactINR, formatINR, pickAccent } from "@/lib/format";

interface BudgetChartProps {
  data: HierarchyData;
  onSelect?: (node: HierarchyNode) => void;
}

/**
 * Minimalist two-panel chart for executives:
 *  - Left  : donut of L1 budget share
 *  - Right : budget vs assigned vs actuals per L1
 *
 * Brand palette only (maroon, gold, warm neutrals). No gradient fills,
 * no chart titles crowding the chrome — the panel header carries that.
 */
export function BudgetChart({ data, onSelect }: BudgetChartProps) {
  const pieData = useMemo(
    () =>
      data
        .map((node, i) => ({
          name: node.name,
          value: node.BUDGET,
          node,
          color: pickAccent(i),
        }))
        .filter((d) => d.value > 0)
        .sort((a, b) => b.value - a.value),
    [data]
  );

  const barData = useMemo(
    () =>
      data
        .map((node, i) => ({
          name: node.name,
          Budget: node.BUDGET,
          Assigned: node.ASSIGNED,
          Actuals: node.ACTUAL_COSTS,
          color: pickAccent(i),
          node,
        }))
        .filter((d) => d.Budget > 0 || d.Assigned > 0 || d.Actuals > 0)
        .sort((a, b) => b.Budget - a.Budget),
    [data]
  );

  const totalBudget = pieData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
      {/* Donut */}
      <div
        data-gsap-item
        className="lg:col-span-2 rounded-xl border border-border glass-surface p-5 shadow-volumetric-sm"
      >
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Budget share
          </h3>
          <p className="text-[11.5px] text-muted-foreground">
            Across {pieData.length} major groups
          </p>
        </div>
        <div className="relative h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={88}
                paddingAngle={2}
                stroke="none"
                isAnimationActive
                animationDuration={700}
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    cursor="pointer"
                    onClick={() => onSelect?.(entry.node)}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number, _name, item) => {
                  const pct = totalBudget
                    ? ((value / totalBudget) * 100).toFixed(1)
                    : "0";
                  return [
                    `${formatINR(value)} · ${pct}%`,
                    (item?.payload as { name?: string })?.name ?? "",
                  ];
                }}
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  background: "var(--popover)",
                  color: "var(--popover-foreground)",
                  fontSize: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Total
            </span>
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {formatCompactINR(totalBudget)}
            </span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11.5px]">
          {pieData.map((entry) => {
            const pct = totalBudget
              ? ((entry.value / totalBudget) * 100).toFixed(1)
              : "0";
            return (
              <motion.button
                key={entry.name}
                onClick={() => onSelect?.(entry.node)}
                whileHover={{ x: 2 }}
                className="flex items-center gap-1.5 rounded px-1 py-0.5 text-left transition-colors hover:bg-muted/60"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ background: entry.color }}
                />
                <span className="truncate text-foreground/90">{entry.name}</span>
                <span className="ml-auto font-mono tabular-nums text-muted-foreground">
                  {pct}%
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bar */}
      <div
        data-gsap-item
        className="lg:col-span-3 rounded-xl border border-border glass-surface p-5 shadow-volumetric-sm"
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-foreground">
              Budget vs spend
            </h3>
            <p className="text-[11.5px] text-muted-foreground">
              Per major group, in INR
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <Legend color="#901040" label="Budget" />
            <Legend color="#2d6a4f" label="Assigned" />
            <Legend color="#c09050" label="Actuals" />
          </div>
        </div>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 4, right: 8, bottom: 4, left: 8 }}
              barGap={2}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={48}
                stroke="var(--border)"
              />
              <YAxis
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                tickFormatter={(v) => formatCompactINR(v).replace("₹", "")}
                width={56}
                stroke="var(--border)"
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  formatINR(value),
                  name,
                ]}
                cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  background: "var(--popover)",
                  color: "var(--popover-foreground)",
                  fontSize: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                }}
              />
              <Bar dataKey="Budget" fill="#901040" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Assigned" fill="#2d6a4f" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Actuals" fill="#c09050" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-sm"
        style={{ background: color }}
      />
      {label}
    </span>
  );
}
