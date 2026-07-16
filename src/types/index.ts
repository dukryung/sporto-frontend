export type SportSlug = "soccer" | "baseball" | "basketball" | "volleyball";

export interface Sport {
  id: string;
  slug: SportSlug;
  name: string;
  icon: string;
  order: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
}

export type MatchStatus = "upcoming" | "live" | "finished";

export interface LiveScore {
  home: number;
  away: number;
  clock: string;
}

export interface Match {
  id: string;
  sportId: string;
  leagueName: string;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
  status: MatchStatus;
  liveScore?: LiveScore;
}

export type OddsMarketType = "1x2" | "handicap" | "over_under" | "moneyline";

export interface OddsSelection {
  id: string;
  marketId: string;
  label: string;
  price: number;
  line?: number;
}

export interface OddsMarket {
  id: string;
  matchId: string;
  type: OddsMarketType;
  label: string;
  selections: OddsSelection[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  balance: number;
}

export type BetType = "single" | "combo";
export type BetStatus = "pending" | "won" | "lost";

export interface BetSelection {
  matchId: string;
  marketId: string;
  selectionId: string;
  label: string;
  price: number;
}

export interface Bet {
  id: string;
  userId: string;
  type: BetType;
  selections: BetSelection[];
  stake: number;
  potentialPayout: number;
  status: BetStatus;
  placedAt: string;
}

export type TransactionType =
  | "deposit"
  | "withdrawal"
  | "bet_placed"
  | "bet_settled";

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  balanceAfter: number;
  createdAt: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  startDate: string;
  endDate: string;
}
