import type { Bet } from "@/types";
import { mockUser } from "./users";

const hoursFromNow = (hours: number) =>
  new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();

export const bets = [
  {
    id: "bet-01",
    userId: mockUser.id,
    type: "single",
    selections: [
      {
        matchId: "match-soc-01",
        marketId: "market-soc-01-1x2",
        selectionId: "sel-soc-01-home",
        label: "FC 한울 홈승",
        price: 2.1,
      },
    ],
    stake: 20000,
    potentialPayout: 42000,
    status: "won",
    placedAt: hoursFromNow(-26),
  },
  {
    id: "bet-02",
    userId: mockUser.id,
    type: "combo",
    selections: [
      {
        matchId: "match-bb-01",
        marketId: "market-bb-01-ml",
        selectionId: "sel-bb-01-away",
        label: "부산 돌핀스 원정승",
        price: 2.05,
      },
      {
        matchId: "match-bk-02",
        marketId: "market-bk-02-ml",
        selectionId: "sel-bk-02-away",
        label: "창원 코메츠 원정승",
        price: 1.6,
      },
    ],
    stake: 15000,
    potentialPayout: 49200,
    status: "lost",
    placedAt: hoursFromNow(-50),
  },
  {
    id: "bet-03",
    userId: mockUser.id,
    type: "single",
    selections: [
      {
        matchId: "match-soc-02",
        marketId: "market-soc-02-1x2",
        selectionId: "sel-soc-02-home",
        label: "부산 스파크 홈승",
        price: 1.85,
      },
    ],
    stake: 30000,
    potentialPayout: 55500,
    status: "pending",
    placedAt: hoursFromNow(-1),
  },
] satisfies Bet[];
