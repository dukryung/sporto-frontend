import type { Transaction } from "@/types";
import { mockUser } from "./users";

const hoursFromNow = (hours: number) =>
  new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();

export const transactions = [
  {
    id: "txn-01",
    userId: mockUser.id,
    type: "deposit",
    amount: 500000,
    balanceAfter: 500000,
    createdAt: hoursFromNow(-72),
  },
  {
    id: "txn-02",
    userId: mockUser.id,
    type: "bet_placed",
    amount: -20000,
    balanceAfter: 480000,
    createdAt: hoursFromNow(-26),
  },
  {
    id: "txn-03",
    userId: mockUser.id,
    type: "bet_settled",
    amount: 42000,
    balanceAfter: 522000,
    createdAt: hoursFromNow(-25),
  },
  {
    id: "txn-04",
    userId: mockUser.id,
    type: "bet_placed",
    amount: -15000,
    balanceAfter: 507000,
    createdAt: hoursFromNow(-50),
  },
  {
    id: "txn-05",
    userId: mockUser.id,
    type: "withdrawal",
    amount: -50000,
    balanceAfter: 457000,
    createdAt: hoursFromNow(-30),
  },
  {
    id: "txn-06",
    userId: mockUser.id,
    type: "bet_placed",
    amount: -30000,
    balanceAfter: 427000,
    createdAt: hoursFromNow(-1),
  },
] satisfies Transaction[];
