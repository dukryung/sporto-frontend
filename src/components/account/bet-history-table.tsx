import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Bet, BetStatus } from "@/types";

const STATUS_LABEL: Record<BetStatus, string> = {
  pending: "대기",
  won: "승",
  lost: "패",
};

const STATUS_VARIANT: Record<BetStatus, "secondary" | "default" | "destructive"> = {
  pending: "secondary",
  won: "default",
  lost: "destructive",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface BetHistoryTableProps {
  bets: Bet[];
}

export function BetHistoryTable({ bets }: BetHistoryTableProps) {
  if (bets.length === 0) {
    return <p className="text-sm text-muted-foreground">베팅 내역이 없습니다.</p>;
  }

  return (
    <Card>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="py-2 pr-4 font-medium">상태</th>
              <th className="py-2 pr-4 font-medium">선택</th>
              <th className="py-2 pr-4 font-medium">스테이크</th>
              <th className="py-2 pr-4 font-medium">예상 배당</th>
              <th className="py-2 font-medium">일시</th>
            </tr>
          </thead>
          <tbody>
            {bets.map((bet) => (
              <tr key={bet.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-4 align-top">
                  <Badge variant={STATUS_VARIANT[bet.status]}>
                    {STATUS_LABEL[bet.status]}
                  </Badge>
                </td>
                <td className="py-3 pr-4 align-top">
                  <div className="flex flex-col gap-0.5">
                    {bet.selections.map((selection) => (
                      <span key={selection.selectionId}>{selection.label}</span>
                    ))}
                  </div>
                  {bet.type === "combo" && (
                    <span className="text-xs text-muted-foreground">
                      콤보 {bet.selections.length}폴더
                    </span>
                  )}
                </td>
                <td className="py-3 pr-4 align-top tabular-nums">
                  {bet.stake.toLocaleString()}원
                </td>
                <td className="py-3 pr-4 align-top font-medium tabular-nums">
                  {bet.potentialPayout.toLocaleString()}원
                </td>
                <td className="py-3 align-top text-muted-foreground">
                  {formatDate(bet.placedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
