import type { Metadata } from "next";

import { getCurrentUser } from "@/lib/data";
import { BalanceCard } from "@/components/account/balance-card";

export const metadata: Metadata = {
  title: "마이페이지 | SPORTO",
};

export default async function MypagePage() {
  const user = await getCurrentUser();

  return <BalanceCard user={user} />;
}
