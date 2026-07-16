import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { OddsButton } from "@/components/odds/odds-button";
import type { Match, MatchStatus, OddsMarket } from "@/types";

const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "예정",
  live: "라이브",
  finished: "종료",
};

interface MatchRowProps {
  match: Match;
  market?: OddsMarket;
}

export function MatchRow({ match, market }: MatchRowProps) {
  const startTime = new Date(match.startTime).toLocaleString("ko-KR", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card px-3 py-3 sm:flex-row sm:items-center sm:gap-4">
      <Link
        href={`/match/${match.id}`}
        className="flex flex-1 items-center gap-3 rounded-md transition-colors hover:bg-muted/60"
      >
        <div className="flex w-16 shrink-0 flex-col items-start gap-1">
          <Badge variant={match.status === "live" ? "default" : "secondary"}>
            {STATUS_LABEL[match.status]}
          </Badge>
        </div>

        <div className="flex-1">
          <p className="text-xs text-muted-foreground">{match.leagueName}</p>
          <p className="text-sm font-medium">
            {match.homeTeam.shortName} <span className="text-muted-foreground">vs</span>{" "}
            {match.awayTeam.shortName}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
          {match.liveScore ? (
            <>
              <span className="text-sm font-semibold tabular-nums">
                {match.liveScore.home} - {match.liveScore.away}
              </span>
              <span className="text-xs text-muted-foreground">{match.liveScore.clock}</span>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">{startTime}</span>
          )}
        </div>
      </Link>

      <div className="flex shrink-0 gap-2 sm:w-56">
        {market ? (
          market.selections.map((selection) => (
            <OddsButton
              key={selection.id}
              match={match}
              market={market}
              selection={selection}
            />
          ))
        ) : (
          <p className="w-full text-center text-xs text-muted-foreground">오즈 정보 없음</p>
        )}
      </div>
    </div>
  );
}
