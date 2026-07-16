import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Match, MatchStatus, OddsMarket, OddsMarketType } from "@/types";

import { OddsButton } from "./odds-button";

const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "예정",
  live: "라이브",
  finished: "종료",
};

const STATUS_VARIANT: Record<MatchStatus, "default" | "secondary" | "outline"> = {
  upcoming: "secondary",
  live: "default",
  finished: "outline",
};

// Preferred market to surface inline on the board; full markets live on the match detail page.
const PRIMARY_MARKET_ORDER: OddsMarketType[] = ["1x2", "moneyline", "handicap", "over_under"];

function pickPrimaryMarket(markets: OddsMarket[]): OddsMarket | undefined {
  for (const type of PRIMARY_MARKET_ORDER) {
    const market = markets.find((m) => m.type === type);
    if (market) return market;
  }
  return markets[0];
}

interface MatchRowProps {
  match: Match;
  markets: OddsMarket[];
}

export function MatchRow({ match, markets }: MatchRowProps) {
  const primaryMarket = pickPrimaryMarket(markets);
  const startTime = new Date(match.startTime).toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href={`/match/${match.id}`} className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex w-16 shrink-0 flex-col items-center gap-1">
            <Badge variant={STATUS_VARIANT[match.status]}>{STATUS_LABEL[match.status]}</Badge>
            <span className="text-[11px] whitespace-nowrap text-muted-foreground tabular-nums">
              {match.liveScore ? match.liveScore.clock : startTime}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-muted-foreground">{match.leagueName}</p>
            <div className="flex items-center justify-between gap-2 text-sm font-medium">
              <span className="truncate">{match.homeTeam.name}</span>
              {match.liveScore && <span className="tabular-nums">{match.liveScore.home}</span>}
            </div>
            <div className="flex items-center justify-between gap-2 text-sm font-medium">
              <span className="truncate">{match.awayTeam.name}</span>
              {match.liveScore && <span className="tabular-nums">{match.liveScore.away}</span>}
            </div>
          </div>
        </Link>

        <div className="flex gap-2 sm:w-56 sm:shrink-0">
          {primaryMarket ? (
            primaryMarket.selections.map((selection) => (
              <OddsButton
                key={selection.id}
                match={match}
                market={primaryMarket}
                selection={selection}
              />
            ))
          ) : (
            <p className="text-xs text-muted-foreground">오즈 준비중</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
