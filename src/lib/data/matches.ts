import type { Match, OddsMarket, SportSlug } from "@/types";
import { matches, oddsMarkets, sports } from "@/lib/mocks";

export async function getMatchesBySport(slug: SportSlug): Promise<Match[]> {
  const sport = sports.find((s) => s.slug === slug);
  if (!sport) return [];
  return matches
    .filter((match) => match.sportId === sport.id)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export async function getMatchById(matchId: string): Promise<Match | undefined> {
  return matches.find((match) => match.id === matchId);
}

export async function getLiveMatches(): Promise<Match[]> {
  return matches.filter((match) => match.status === "live");
}

export async function getOddsForMatch(matchId: string): Promise<OddsMarket[]> {
  return oddsMarkets.filter((market) => market.matchId === matchId);
}
