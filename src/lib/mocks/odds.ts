import type { OddsMarket } from "@/types";

export const oddsMarkets = [
  // soccer — 1x2
  {
    id: "market-soc-01-1x2",
    matchId: "match-soc-01",
    type: "1x2",
    label: "승무패",
    selections: [
      { id: "sel-soc-01-home", marketId: "market-soc-01-1x2", label: "홈승", price: 2.1 },
      { id: "sel-soc-01-draw", marketId: "market-soc-01-1x2", label: "무", price: 3.4 },
      { id: "sel-soc-01-away", marketId: "market-soc-01-1x2", label: "원정승", price: 3.2 },
    ],
  },
  {
    id: "market-soc-02-1x2",
    matchId: "match-soc-02",
    type: "1x2",
    label: "승무패",
    selections: [
      { id: "sel-soc-02-home", marketId: "market-soc-02-1x2", label: "홈승", price: 1.85 },
      { id: "sel-soc-02-draw", marketId: "market-soc-02-1x2", label: "무", price: 3.6 },
      { id: "sel-soc-02-away", marketId: "market-soc-02-1x2", label: "원정승", price: 4.1 },
    ],
  },
  {
    id: "market-soc-02-ou",
    matchId: "match-soc-02",
    type: "over_under",
    label: "총 득점 오버/언더 2.5",
    selections: [
      { id: "sel-soc-02-over", marketId: "market-soc-02-ou", label: "오버", price: 1.95, line: 2.5 },
      { id: "sel-soc-02-under", marketId: "market-soc-02-ou", label: "언더", price: 1.85, line: 2.5 },
    ],
  },
  {
    id: "market-soc-03-1x2",
    matchId: "match-soc-03",
    type: "1x2",
    label: "승무패",
    selections: [
      { id: "sel-soc-03-home", marketId: "market-soc-03-1x2", label: "홈승", price: 2.5 },
      { id: "sel-soc-03-draw", marketId: "market-soc-03-1x2", label: "무", price: 3.1 },
      { id: "sel-soc-03-away", marketId: "market-soc-03-1x2", label: "원정승", price: 2.7 },
    ],
  },
  {
    id: "market-soc-04-1x2",
    matchId: "match-soc-04",
    type: "1x2",
    label: "승무패",
    selections: [
      { id: "sel-soc-04-home", marketId: "market-soc-04-1x2", label: "홈승", price: 1.7 },
      { id: "sel-soc-04-draw", marketId: "market-soc-04-1x2", label: "무", price: 3.7 },
      { id: "sel-soc-04-away", marketId: "market-soc-04-1x2", label: "원정승", price: 4.6 },
    ],
  },
  // baseball — moneyline
  {
    id: "market-bb-01-ml",
    matchId: "match-bb-01",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bb-01-home", marketId: "market-bb-01-ml", label: "홈승", price: 1.75 },
      { id: "sel-bb-01-away", marketId: "market-bb-01-ml", label: "원정승", price: 2.05 },
    ],
  },
  {
    id: "market-bb-02-ml",
    matchId: "match-bb-02",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bb-02-home", marketId: "market-bb-02-ml", label: "홈승", price: 1.55 },
      { id: "sel-bb-02-away", marketId: "market-bb-02-ml", label: "원정승", price: 2.4 },
    ],
  },
  {
    id: "market-bb-02-ou",
    matchId: "match-bb-02",
    type: "over_under",
    label: "총 득점 오버/언더 8.5",
    selections: [
      { id: "sel-bb-02-over", marketId: "market-bb-02-ou", label: "오버", price: 1.9, line: 8.5 },
      { id: "sel-bb-02-under", marketId: "market-bb-02-ou", label: "언더", price: 1.9, line: 8.5 },
    ],
  },
  {
    id: "market-bb-03-ml",
    matchId: "match-bb-03",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bb-03-home", marketId: "market-bb-03-ml", label: "홈승", price: 1.9 },
      { id: "sel-bb-03-away", marketId: "market-bb-03-ml", label: "원정승", price: 1.9 },
    ],
  },
  {
    id: "market-bb-04-ml",
    matchId: "match-bb-04",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bb-04-home", marketId: "market-bb-04-ml", label: "홈승", price: 2.2 },
      { id: "sel-bb-04-away", marketId: "market-bb-04-ml", label: "원정승", price: 1.65 },
    ],
  },
  // basketball — moneyline (+ handicap sample)
  {
    id: "market-bk-01-ml",
    matchId: "match-bk-01",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bk-01-home", marketId: "market-bk-01-ml", label: "홈승", price: 1.8 },
      { id: "sel-bk-01-away", marketId: "market-bk-01-ml", label: "원정승", price: 1.95 },
    ],
  },
  {
    id: "market-bk-01-handicap",
    matchId: "match-bk-01",
    type: "handicap",
    label: "핸디캡 -3.5",
    selections: [
      { id: "sel-bk-01-hcap-home", marketId: "market-bk-01-handicap", label: "홈 -3.5", price: 1.9, line: -3.5 },
      { id: "sel-bk-01-hcap-away", marketId: "market-bk-01-handicap", label: "원정 +3.5", price: 1.9, line: 3.5 },
    ],
  },
  {
    id: "market-bk-02-ml",
    matchId: "match-bk-02",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bk-02-home", marketId: "market-bk-02-ml", label: "홈승", price: 2.3 },
      { id: "sel-bk-02-away", marketId: "market-bk-02-ml", label: "원정승", price: 1.6 },
    ],
  },
  {
    id: "market-bk-03-ml",
    matchId: "match-bk-03",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-bk-03-home", marketId: "market-bk-03-ml", label: "홈승", price: 1.7 },
      { id: "sel-bk-03-away", marketId: "market-bk-03-ml", label: "원정승", price: 2.15 },
    ],
  },
  // volleyball — moneyline
  {
    id: "market-vb-01-ml",
    matchId: "match-vb-01",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-vb-01-home", marketId: "market-vb-01-ml", label: "홈승", price: 1.65 },
      { id: "sel-vb-01-away", marketId: "market-vb-01-ml", label: "원정승", price: 2.25 },
    ],
  },
  {
    id: "market-vb-02-ml",
    matchId: "match-vb-02",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-vb-02-home", marketId: "market-vb-02-ml", label: "홈승", price: 1.95 },
      { id: "sel-vb-02-away", marketId: "market-vb-02-ml", label: "원정승", price: 1.85 },
    ],
  },
  {
    id: "market-vb-03-ml",
    matchId: "match-vb-03",
    type: "moneyline",
    label: "승패",
    selections: [
      { id: "sel-vb-03-home", marketId: "market-vb-03-ml", label: "홈승", price: 2.05 },
      { id: "sel-vb-03-away", marketId: "market-vb-03-ml", label: "원정승", price: 1.75 },
    ],
  },
] satisfies OddsMarket[];
