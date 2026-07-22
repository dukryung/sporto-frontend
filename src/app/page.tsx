import { getSports, getMatchesBySport, getOddsForMatch } from "@/lib/data";
import { getPromotions } from "@/lib/data/promotions";
import { Badge } from "@/components/ui/badge";
import { OddsBoard, pickPrimaryMarket, type MatchWithMarket } from "@/components/odds/odds-board";
import { BannerCarousel } from "@/components/promotions/banner-carousel";
import type { MatchStatus } from "@/types";

const STATUS_ORDER: Record<MatchStatus, number> = { live: 0, upcoming: 1, finished: 2 };

export default async function Home() {
  const [sports, promotions] = await Promise.all([getSports(), getPromotions()]);

  const matchesBySport = await Promise.all(
    sports.map((sport) => getMatchesBySport(sport.slug)),
  );
  const upcomingAndLive = matchesBySport
    .flat()
    .filter((match) => match.status !== "finished");

  const items: MatchWithMarket[] = await Promise.all(
    upcomingAndLive.map(async (match) => ({
      match,
      market: pickPrimaryMarket(await getOddsForMatch(match.id)),
    })),
  );

  items.sort((a, b) => {
    const statusDiff = STATUS_ORDER[a.match.status] - STATUS_ORDER[b.match.status];
    if (statusDiff !== 0) return statusDiff;
    return a.match.startTime.localeCompare(b.match.startTime);
  });

  const liveCount = upcomingAndLive.filter((match) => match.status === "live").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {promotions.length > 0 && (
        <section className="mb-8">
          <BannerCarousel promotions={promotions} />
        </section>
      )}

      <div className="mb-6 flex items-center gap-2">
        <h1 className="text-3xl font-extrabold tracking-tighter">홈</h1>
        <Badge variant="secondary">{liveCount}경기 진행중</Badge>
      </div>

      <OddsBoard
        sports={sports}
        items={items}
        groupBySport
        emptyMessage="예정된 경기가 없습니다."
      />
    </div>
  );
}
