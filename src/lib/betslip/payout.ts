import type { BetType } from "@/types";

export interface PayoutSelection {
  price: number;
}

export function getBetType(selectionCount: number): BetType {
  return selectionCount > 1 ? "combo" : "single";
}

/** Product of all selection prices — the combined odds for a single/combo bet. */
export function calculateComboPrice(selections: PayoutSelection[]): number {
  if (selections.length === 0) return 0;
  return selections.reduce((product, selection) => product * selection.price, 1);
}

export function calculatePotentialPayout(
  selections: PayoutSelection[],
  stake: number,
): number {
  if (selections.length === 0 || stake <= 0) return 0;
  return Math.round(stake * calculateComboPrice(selections));
}
