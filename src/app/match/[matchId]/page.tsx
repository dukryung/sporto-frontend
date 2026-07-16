import Link from "next/link";
import { notFound } from "next/navigation";

import { getMatchById, getOddsForMatch } from "@/lib/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { OddsButton } from "@/components/odds/odds-button";
import type { MatchStatus, OddsMarketType } from "@/types";

const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "경기 예정",
  live: "라이브",
  finished: "종료",
};

const MARKET_TYPE_ORDER: OddsMarketType[] = ["1x2", "handicap", "over_under", "moneyline"];

interface MatchPageProps {
  params: Promise<{ matchId: string }>;
}

export default async function MatchPage({ params }: MatchPageProps) {
  const { matchId } = await params;
  const match = await getMatchById(matchId);

  if (!match) {
    notFound();
  }

  const markets = await getOddsForMatch(matchId);
  const sortedMarkets = [...markets].sort(
    (a, b) => MARKET_TYPE_ORDER.indexOf(a.type) - MARKET_TYPE_ORDER.indexOf(b.type),
  );

  const startTime = new Date(match.startTime).toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="mb-4 inline-block text-sm text-muted-foreground hover:text-foreground">
        ← 홈으로
      </Link>

      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge variant={match.status === "live" ? "default" : "secondary"}>
              {STATUS_LABEL[match.status]}
            </Badge>
            <span className="text-sm text-muted-foreground">{match.leagueName}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-1 flex-col items-center gap-2 text-center">
              <Avatar size="lg">
                <AvatarFallback>{match.homeTeam.shortName.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold">{match.homeTeam.name}</span>
            </div>

            <div className="flex flex-col items-center gap-1 px-4">
              {match.liveScore ? (
                <>
                  <span className="text-2xl font-bold tabular-nums">
                    {match.liveScore.home} - {match.liveScore.away}
                  </span>
                  <span className="text-xs text-muted-foreground">{match.liveScore.clock}</span>
                </>
              ) : (
                <span className="text-sm text-muted-foreground">{startTime}</span>
              )}
            </div>

            <div className="flex flex-1 flex-col items-center gap-2 text-center">
              <Avatar size="lg">
                <AvatarFallback>{match.awayTeam.shortName.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold">{match.awayTeam.name}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {sortedMarkets.length > 0 ? (
        <div className="flex flex-col gap-4">
          {sortedMarkets.map((market) => (
            <Card key={market.id}>
              <CardHeader>
                <CardTitle className="text-sm">{market.label}</CardTitle>
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                <div className="flex gap-2">
                  {market.selections.map((selection) => (
                    <OddsButton
                      key={selection.id}
                      match={match}
                      market={market}
                      selection={selection}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">이 경기에는 등록된 마켓이 없습니다.</p>
      )}
    </div>
  );
}
