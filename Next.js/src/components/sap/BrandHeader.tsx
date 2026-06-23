"use client";

import Image from "next/image";
import { ExternalLink, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { EXCEL_SHEET_URL } from "@/lib/brand";

/**
 * House of Hiranandani branded masthead. Single-line, premium feel:
 * logo on the left, optional "View source sheet" link on the right,
 * theme toggle, no clutter. Designed for C-suite consumption.
 */
export function BrandHeader() {
  const { theme, setTheme } = useTheme();
  const hasSourceLink = EXCEL_SHEET_URL && EXCEL_SHEET_URL.length > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-border/40 glass-surface shadow-volumetric-sm">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center gap-3"
        >
          <Image
            src="/hoh-logo.png"
            alt="House of Hiranandani"
            width={200}
            height={50}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </div>

        <div className="flex items-center gap-2">
          {hasSourceLink && (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="gap-1.5 text-[12.5px] font-medium text-foreground/80 hover:bg-hoh-maroon-light hover:text-hoh-maroon dark:hover:bg-hoh-maroon-light/20"
            >
              <a
                href={EXCEL_SHEET_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline"> Download Excel Sheet</span>
                <span className="sm:hidden">Sheet</span>
              </a>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-foreground/70 hover:bg-hoh-maroon-light hover:text-hoh-maroon dark:hover:bg-hoh-maroon-light/20"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </div>
    </header>
  );
}
