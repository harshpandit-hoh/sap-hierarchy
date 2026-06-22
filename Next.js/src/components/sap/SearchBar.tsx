"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  matchCount?: number;
}

export function SearchBar({ value, onChange, matchCount }: SearchBarProps) {
  return (
    <div className="relative flex-1 min-w-[220px] max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search categories…"
        className="h-9 border-border bg-card pl-9 pr-9 text-[13px] placeholder:text-muted-foreground/70 focus-visible:ring-[#c09050]/40"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {value && matchCount !== undefined && (
        <span className="absolute right-9 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
          {matchCount} match{matchCount === 1 ? "" : "es"}
        </span>
      )}
    </div>
  );
}
