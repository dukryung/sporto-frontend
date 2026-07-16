import type { Bet, BetSelection, Transaction, User } from "@/types";
import { bets, mockUser, transactions } from "@/lib/mocks";

export async function getCurrentUser(): Promise<User> {
  return mockUser;
}

export async function getBetHistory(userId: string): Promise<Bet[]> {
  return bets
    .filter((bet) => bet.userId === userId)
    .sort((a, b) => b.placedAt.localeCompare(a.placedAt));
}

export async function getTransactions(userId: string): Promise<Transaction[]> {
  return transactions
    .filter((txn) => txn.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export interface PlaceBetPayload {
  userId: string;
  selections: BetSelection[];
  stake: number;
}

/**
 * Mock-only bet placement. Not wired to real balance/settlement — a real
 * backend implementation should validate balance and persist atomically.
 */
export async function placeBet(payload: PlaceBetPayload): Promise<Bet> {
  const potentialPayout = Math.round(
    payload.stake *
      payload.selections.reduce((product, selection) => product * selection.price, 1),
  );

  return {
    id: `bet-mock-${Date.now()}`,
    userId: payload.userId,
    type: payload.selections.length > 1 ? "combo" : "single",
    selections: payload.selections,
    stake: payload.stake,
    potentialPayout,
    status: "pending",
    placedAt: new Date().toISOString(),
  };
}
