"use client";

import { cn } from "@/lib/utils";
import { useBetslip } from "@/store/betslip";
import type { Match, OddsMarket, OddsSelection } from "@/types";

interface OddsButtonProps {
  match: Pick<Match, "id" | "homeTeam" | "awayTeam">;
  market: Pick<OddsMarket, "id" | "label">;
  selection: OddsSelection;
  className?: string;
}

/**
 * Odds price toggle used by odds-board UI. Adds/removes the selection from
 * the shared betslip; selecting another outcome in the same market replaces
 * the previous one (see betslipReducer in @/store/betslip).
 */
export function OddsButton({ match, market, selection, className }: OddsButtonProps) {
  const { selections, addSelection, removeSelection } = useBetslip();
  const active = selections.some((s) => s.selectionId === selection.id);

  const handleClick = () => {
    if (active) {
      removeSelection(selection.id);
      return;
    }
    addSelection({
      matchId: match.id,
      marketId: market.id,
      selectionId: selection.id,
      matchLabel: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
      marketLabel: market.label,
      label: selection.label,
      price: selection.price,
    });
  };

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={handleClick}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-0.5 rounded-md border px-2 py-1.5 text-xs font-medium transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-[0_0_10px_color-mix(in_oklch,var(--primary),transparent_55%)]"
          : "border-border bg-muted/40 text-foreground hover:border-primary/40 hover:bg-muted",
        className,
      )}
    >
      <span
        className={cn(
          "text-[11px]",
          active ? "text-primary-foreground/80" : "text-muted-foreground",
        )}
      >
        {selection.label}
      </span>
      <span className="font-semibold tabular-nums">{selection.price.toFixed(2)}</span>
    </button>
  );
}
