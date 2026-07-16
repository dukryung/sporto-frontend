import { MatchRow } from "@/components/odds/match-row";
import { SportTabs } from "@/components/odds/sport-tabs";
import type { Match, OddsMarket, OddsMarketType, Sport } from "@/types";

export interface MatchWithMarket {
  match: Match;
  market?: OddsMarket;
}

const MARKET_PRIORITY: OddsMarketType[] = ["1x2", "moneyline", "handicap", "over_under"];

/** Picks the market shown inline on a MatchRow — the board only has room for one. */
export function pickPrimaryMarket(markets: OddsMarket[]): OddsMarket | undefined {
  return [...markets].sort(
    (a, b) => MARKET_PRIORITY.indexOf(a.type) - MARKET_PRIORITY.indexOf(b.type),
  )[0];
}

interface OddsBoardProps {
  sports: Sport[];
  items: MatchWithMarket[];
  /** Group rows into per-sport sections (home view) instead of a single list (sport page). */
  groupBySport?: boolean;
  emptyMessage?: string;
}

export function OddsBoard({
  sports,
  items,
  groupBySport = false,
  emptyMessage = "표시할 경기가 없습니다.",
}: OddsBoardProps) {
  return (
    <div className="flex flex-col gap-4">
      <SportTabs sports={sports} />

      {items.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : groupBySport ? (
        <div className="flex flex-col gap-6">
          {sports.map((sport) => {
            const sportItems = items.filter(({ match }) => match.sportId === sport.id);
            if (sportItems.length === 0) return null;

            return (
              <section key={sport.id} className="flex flex-col gap-2">
                <h2 className="text-sm font-semibold tracking-tight">{sport.name}</h2>
                <div className="flex flex-col gap-2">
                  {sportItems.map(({ match, market }) => (
                    <MatchRow key={match.id} match={match} market={market} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {items.map(({ match, market }) => (
            <MatchRow key={match.id} match={match} market={market} />
          ))}
        </div>
      )}
    </div>
  );
}
