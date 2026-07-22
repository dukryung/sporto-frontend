"use client";

import { useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { getCurrentUser, placeBet } from "@/lib/data";
import { useBetslip } from "@/store/betslip";

import { BetSlipItem } from "./bet-slip-item";
import { PayoutSummary } from "./payout-summary";
import { StakeInput } from "./stake-input";

type PlaceBetResult =
  | { status: "idle" }
  | { status: "success"; betId: string }
  | { status: "error"; message: string };

function BetSlipBody({ onPlaced }: { onPlaced?: () => void }) {
  const { selections, stake, removeSelection, setStake, clear } = useBetslip();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PlaceBetResult>({ status: "idle" });

  const handlePlaceBet = () => {
    startTransition(async () => {
      try {
        const user = await getCurrentUser();
        const bet = await placeBet({
          userId: user.id,
          selections: selections.map(
            ({ matchId, marketId, selectionId, label, price }) => ({
              matchId,
              marketId,
              selectionId,
              label,
              price,
            }),
          ),
          stake,
        });
        setResult({ status: "success", betId: bet.id });
        clear();
        onPlaced?.();
      } catch {
        setResult({
          status: "error",
          message: "베팅 접수에 실패했습니다. 다시 시도해주세요.",
        });
      }
    });
  };

  if (selections.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-6 text-center text-sm text-muted-foreground">
        <p>베팅슬립이 비어 있습니다.</p>
        <p>오즈를 선택하면 여기에 담깁니다.</p>
      </div>
    );
  }

  const canPlaceBet = stake > 0 && !isPending;

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          선택 {selections.length}건
        </span>
        <Button type="button" variant="ghost" size="sm" onClick={clear}>
          전체 삭제
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        {selections.map((selection) => (
          <BetSlipItem
            key={selection.selectionId}
            selection={selection}
            onRemove={removeSelection}
          />
        ))}
      </div>

      <StakeInput value={stake} onChange={setStake} />
      <PayoutSummary selections={selections} stake={stake} />

      {result.status === "success" && (
        <p className="text-sm text-primary">베팅이 접수되었습니다. (mock)</p>
      )}
      {result.status === "error" && (
        <p className="text-sm text-destructive">{result.message}</p>
      )}

      <Button
        type="button"
        disabled={!canPlaceBet}
        onClick={handlePlaceBet}
        className="transition-all hover:scale-[1.01] hover:shadow-[0_0_16px_color-mix(in_oklch,var(--primary),transparent_45%)]"
      >
        {isPending ? "처리 중..." : "베팅하기"}
      </Button>
    </div>
  );
}

export function BetSlip() {
  const { selections } = useBetslip();
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-80 shrink-0 flex-col border-l border-border bg-background lg:flex">
        <div className="border-b border-border p-4">
          <h2 className="font-heading text-base font-medium">베팅슬립</h2>
        </div>
        <BetSlipBody />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <div className="fixed right-4 bottom-4 z-30 lg:hidden">
          <Button
            type="button"
            className="gap-2 rounded-full shadow-lg"
            onClick={() => setOpen(true)}
          >
            베팅슬립
            {selections.length > 0 && (
              <Badge variant="secondary">{selections.length}</Badge>
            )}
          </Button>
        </div>
        <SheetContent side="bottom" className="flex max-h-[85vh] flex-col">
          <SheetHeader>
            <SheetTitle>베팅슬립</SheetTitle>
          </SheetHeader>
          <BetSlipBody onPlaced={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
