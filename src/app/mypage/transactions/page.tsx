import type { Metadata } from "next";

import { getCurrentUser, getTransactions } from "@/lib/data";
import { TransactionTable } from "@/components/account/transaction-table";

export const metadata: Metadata = {
  title: "거래 내역 | SPORTO",
};

export default async function MypageTransactionsPage() {
  const user = await getCurrentUser();
  const transactions = await getTransactions(user.id);

  return <TransactionTable transactions={transactions} />;
}
