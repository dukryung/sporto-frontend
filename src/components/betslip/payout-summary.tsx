import { Badge } from "@/components/ui/badge";
import {
  calculateComboPrice,
  calculatePotentialPayout,
  getBetType,
} from "@/lib/betslip";
import type { BetSlipSelection } from "@/store/betslip";

interface PayoutSummaryProps {
  selections: BetSlipSelection[];
  stake: number;
}

export function PayoutSummary({ selections, stake }: PayoutSummaryProps) {
  const betType = getBetType(selections.length);
  const comboPrice = calculateComboPrice(selections);
  const potentialPayout = calculatePotentialPayout(selections, stake);

  return (
    <div className="flex flex-col gap-2 rounded-lg bg-muted/40 p-3 text-sm">
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground">베팅 종류</span>
        <Badge variant="secondary">{betType === "combo" ? "콤보" : "단폴"}</Badge>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground">
          {betType === "combo" ? "합산 배당" : "배당"}
        </span>
        <span className="font-semibold tabular-nums">{comboPrice.toFixed(2)}</span>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2">
        <span className="text-muted-foreground">예상 페이아웃</span>
        <span className="text-base font-bold text-gold tabular-nums">
          {potentialPayout.toLocaleString()}원
        </span>
      </div>
    </div>
  );
}
