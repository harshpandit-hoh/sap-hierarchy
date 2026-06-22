"use client";

import { motion } from "framer-motion";

export function LoadingState() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-[84px] animate-pulse rounded-xl border border-border bg-card"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2 h-[300px] animate-pulse rounded-xl border border-border bg-card" />
        <div className="lg:col-span-3 h-[300px] animate-pulse rounded-xl border border-border bg-card" />
      </div>
      <div className="h-[420px] animate-pulse rounded-xl border border-border bg-card" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center gap-2 text-xs text-muted-foreground"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#901040]" />
        Loading project budget…
      </motion.div>
    </div>
  );
}
