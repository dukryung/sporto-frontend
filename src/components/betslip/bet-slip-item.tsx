"use client";

import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { BetSlipSelection } from "@/store/betslip";

interface BetSlipItemProps {
  selection: BetSlipSelection;
  onRemove: (selectionId: string) => void;
}

export function BetSlipItem({ selection, onRemove }: BetSlipItemProps) {
  return (
    <div className="flex items-start justify-between gap-2 rounded-lg bg-muted/40 p-3">
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">{selection.matchLabel}</p>
        <p className="truncate text-sm font-medium">{selection.label}</p>
        <p className="truncate text-xs text-muted-foreground">{selection.marketLabel}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="text-sm font-semibold tabular-nums">
          {selection.price.toFixed(2)}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="선택 제거"
          onClick={() => onRemove(selection.selectionId)}
        >
          <XIcon className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
