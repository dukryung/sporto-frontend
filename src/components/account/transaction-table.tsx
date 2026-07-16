import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { Transaction, TransactionType } from "@/types";

const TYPE_LABEL: Record<TransactionType, string> = {
  deposit: "입금",
  withdrawal: "출금",
  bet_placed: "베팅",
  bet_settled: "정산",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface TransactionTableProps {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  if (transactions.length === 0) {
    return <p className="text-sm text-muted-foreground">거래 내역이 없습니다.</p>;
  }

  return (
    <Card>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="py-2 pr-4 font-medium">구분</th>
              <th className="py-2 pr-4 font-medium">금액</th>
              <th className="py-2 pr-4 font-medium">거래 후 잔액</th>
              <th className="py-2 font-medium">일시</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-4">{TYPE_LABEL[txn.type]}</td>
                <td
                  className={cn(
                    "py-3 pr-4 font-medium tabular-nums",
                    txn.amount >= 0 ? "text-foreground" : "text-destructive",
                  )}
                >
                  {txn.amount >= 0 ? "+" : ""}
                  {txn.amount.toLocaleString()}원
                </td>
                <td className="py-3 pr-4 tabular-nums">
                  {txn.balanceAfter.toLocaleString()}원
                </td>
                <td className="py-3 text-muted-foreground">{formatDate(txn.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
