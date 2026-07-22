import { Wallet } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { User } from "@/types";

interface BalanceCardProps {
  user: User;
}

export function BalanceCard({ user }: BalanceCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardDescription className="flex items-center gap-1.5">
          <Wallet className="size-3.5 text-gold" />
          {user.username}님의 잔액
        </CardDescription>
        <CardTitle className="text-3xl font-semibold text-gold tabular-nums">
          {user.balance.toLocaleString()}원
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">
          mock 지갑입니다. 실제 입출금/정산은 이루어지지 않습니다.
        </p>
      </CardContent>
    </Card>
  );
}
