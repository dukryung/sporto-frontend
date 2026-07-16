import type { Match, OddsMarket, Sport } from "@/types";

import { MatchRow } from "./match-row";
import { SportTabs } from "./sport-tabs";

export interface OddsBoardEntry {
  match: Match;
  markets: OddsMarket[];
}

interface OddsBoardProps {
  sports: Sport[];
  entries: OddsBoardEntry[];
  /** Split entries into per-sport sections (used on the home page, which spans all sports). */
  groupBySport?: boolean;
  emptyMessage?: string;
}

export function OddsBoard({
  sports,
  entries,
  groupBySport = false,
  emptyMessage = "표시할 경기가 없습니다.",
}: OddsBoardProps) {
  const groups = groupBySport
    ? sports
        .map((sport) => ({
          sport,
          entries: entries.filter((entry) => entry.match.sportId === sport.id),
        }))
        .filter((group) => group.entries.length > 0)
    : [{ sport: null, entries }];

  return (
    <div className="flex flex-col gap-6">
      <SportTabs sports={sports} />

      {entries.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        groups.map((group) => (
          <section key={group.sport?.id ?? "all"} className="flex flex-col gap-3">
            {group.sport && (
              <h2 className="text-lg font-semibold tracking-tight">{group.sport.name}</h2>
            )}
            <div className="flex flex-col gap-2">
              {group.entries.map(({ match, markets }) => (
                <MatchRow key={match.id} match={match} markets={markets} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
