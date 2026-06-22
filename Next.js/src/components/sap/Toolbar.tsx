"use client";

import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ToolbarProps {
  onExpandAll: () => void;
  onCollapseAll: () => void;
  expandAll: boolean;
}

/**
 * Minimal toolbar — only Expand/Collapse all. No upload, no source link,
 * no refresh button. C-suite expects fewer controls, not more.
 */
export function Toolbar({
  onExpandAll,
  onCollapseAll,
  expandAll,
}: ToolbarProps) {
  return (
    <TooltipProvider delayDuration={250}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            onClick={expandAll ? onCollapseAll : onExpandAll}
            className="gap-1.5 border-border bg-card text-[12.5px] font-medium hover:bg-hoh-maroon-light hover:text-hoh-maroon dark:hover:bg-hoh-maroon-light/20"
          >
            {expandAll ? (
              <ChevronsDownUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronsUpDown className="h-3.5 w-3.5" />
            )}
            {expandAll ? "Collapse all" : "Expand all"}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Toggle every level at once</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
