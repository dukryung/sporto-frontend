import type { Metadata } from "next";

import { getBetHistory, getCurrentUser } from "@/lib/data";
import { BetHistoryTable } from "@/components/account/bet-history-table";

export const metadata: Metadata = {
  title: "베팅 내역 | SPORTO",
};

export default async function MypageBetsPage() {
  const user = await getCurrentUser();
  const bets = await getBetHistory(user.id);

  return <BetHistoryTable bets={bets} />;
}
