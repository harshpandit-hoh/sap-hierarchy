"use client";

import { Wallet, Receipt, FileCheck2, Layers, PiggyBank, Gauge } from "lucide-react";
import { formatCompactINR, formatPercent, totals as sumTotals } from "@/lib/format";
import { HierarchyData } from "@/lib/hierarchy-types";
import { useGsapCountUp } from "./useGsap";

interface KpiCardsProps {
  data: HierarchyData;
  loading?: boolean;
}

/**
 * Premium KPI strip — six tiles with GSAP-driven count-up animations
 * and volumetric shadows. The maroon "Total Budget" tile and gold
 * "Available" tile cast brand-tinted glows for depth.
 */
export function KpiCards({ data, loading }: KpiCardsProps) {
  const t = sumTotals(data);
  const util = t.BUDGET ? (t.ASSIGNED / t.BUDGET) * 100 : 0;

  const cards = [
    {
      key: "budget",
      label: "Total Budget",
      icon: Wallet,
      value: t.BUDGET,
      format: (n: number) => formatCompactINR(n),
      featured: true,
    },
    {
      key: "actual",
      label: "Actuals",
      icon: Receipt,
      value: t.ACTUAL_COSTS,
      format: (n: number) => formatCompactINR(n),
    },
    {
      key: "commit",
      label: "Commitment",
      icon: FileCheck2,
      value: t.COMMITMENT,
      format: (n: number) => formatCompactINR(n),
    },
    {
      key: "assigned",
      label: "Assigned",
      icon: Layers,
      value: t.ASSIGNED,
      format: (n: number) => formatCompactINR(n),
    },
    {
      key: "avail",
      label: "Available",
      icon: PiggyBank,
      value: t.BUDGET_AVAIL,
      format: (n: number) => formatCompactINR(n),
      gold: true,
    },
    {
      key: "util",
      label: "Utilization",
      icon: Gauge,
      value: util,
      format: (n: number) => formatPercent(n, 1),
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {cards.map((c) => {
        const Icon = c.icon;
        const featured = "featured" in c && c.featured;
        const gold = "gold" in c && c.gold;

        return (
          <KpiTile
            key={c.key}
            label={c.label}
            value={c.value}
            format={c.format}
            icon={Icon}
            featured={featured}
            gold={gold}
            loading={loading}
            isUtil={c.key === "util"}
            utilValue={util}
          />
        );
      })}
    </div>
  );
}

interface KpiTileProps {
  label: string;
  value: number;
  format: (n: number) => string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
  gold?: boolean;
  loading?: boolean;
  isUtil?: boolean;
  utilValue?: number;
}

function KpiTile({
  label,
  value,
  format,
  icon: Icon,
  featured,
  gold,
  loading,
  isUtil,
  utilValue = 0,
}: KpiTileProps) {
  const countRef = useGsapCountUp(value, { duration: 1.8, format });

  const shadowClass = featured
    ? "shadow-volumetric-maroon"
    : gold
    ? "shadow-volumetric-gold"
    : "shadow-volumetric-sm";

  const surfaceClass = featured
    ? "border-transparent bg-gradient-to-br from-[#901040] to-[#6e0c31] text-white"
    : gold
    ? "border-[#e0c890] bg-gradient-to-br from-[#faf0db] to-[#f3e2c0] text-[#5a3d1a] dark:border-[#4a3818] dark:from-[#2a2014] dark:to-[#3a2c18] dark:text-[#e0c890]"
    : "border-border glass-surface text-foreground";

  return (
    <div
      data-gsap-item
      className={`group relative overflow-hidden rounded-xl border ${surfaceClass} ${shadowClass} transition-transform duration-300 will-change-transform hover:-translate-y-1`}
    >
      <div className="flex items-center justify-between px-4 pt-3.5">
        <span
          className={`text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
            featured
              ? "text-white/80"
              : gold
              ? "text-[#8a6d52] dark:text-[#c8a878]"
              : "text-muted-foreground"
          }`}
        >
          {label}
        </span>
        <Icon
          className={`h-3.5 w-3.5 ${
            featured
              ? "text-white/70"
              : gold
              ? "text-[#a87534] dark:text-[#d4a76a]"
              : "text-muted-foreground/70"
          }`}
        />
      </div>
      <div className="px-4 pb-4 pt-2">
        <p className="font-mono text-xl font-semibold leading-none tabular-nums sm:text-[22px]">
          {loading ? (
            <span
              className={`inline-block h-5 w-20 animate-pulse rounded ${
                featured ? "bg-white/20" : "bg-muted"
              }`}
            />
          ) : (
            <span ref={countRef}>{format(0)}</span>
          )}
        </p>
        {isUtil && (
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-current/10">
            <div
              className={`h-full ${
                utilValue > 100
                  ? "bg-[#a02838]"
                  : "bg-[#901040] dark:bg-[#c8364a]"
              }`}
              style={{ width: `${Math.min(100, utilValue)}%` }}
            />
          </div>
        )}
      </div>
      {featured && (
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#c09050] to-transparent opacity-60" />
      )}
    </div>
  );
}
