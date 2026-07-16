import Link from "next/link";

import { getSports, getLiveMatches, getOddsForMatch } from "@/lib/data";
import { getPromotions } from "@/lib/data/promotions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OddsButton } from "@/components/odds/odds-button";
import { BannerCarousel } from "@/components/promotions/banner-carousel";

export default async function Home() {
  const [sports, liveMatches, promotions] = await Promise.all([
    getSports(),
    getLiveMatches(),
    getPromotions(),
  ]);
  const liveMatchOdds = await Promise.all(
    liveMatches.map(async (match) => ({
      match,
      market: (await getOddsForMatch(match.id))[0],
    })),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {promotions.length > 0 && (
        <section className="mb-8">
          <BannerCarousel promotions={promotions} />
        </section>
      )}

      <div className="mb-6 flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">홈</h1>
        <Badge variant="secondary">{liveMatches.length}경기 진행중</Badge>
      </div>

      {liveMatchOdds.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-lg font-semibold tracking-tight">실시간 오즈</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {liveMatchOdds.map(({ match, market }) => (
              <Card key={match.id}>
                <CardHeader>
                  <CardTitle className="text-sm">
                    {match.homeTeam.shortName} vs {match.awayTeam.shortName}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {market ? (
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
                  ) : (
                    <p className="text-sm text-muted-foreground">오즈 정보 없음</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sports.map((sport) => (
          <Link key={sport.id} href={`/sports/${sport.slug}`}>
            <Card className="transition-colors hover:border-primary">
              <CardHeader>
                <CardTitle>{sport.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                오즈보드 준비 중
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
