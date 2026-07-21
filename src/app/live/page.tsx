import { getLiveMatches, getOddsForMatch, getSports } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { OddsBoard, pickPrimaryMarket, type MatchWithMarket } from "@/components/odds/odds-board";

export default async function LivePage() {
  const [sports, matches] = await Promise.all([getSports(), getLiveMatches()]);

  const items: MatchWithMarket[] = await Promise.all(
    matches.map(async (match) => ({
      match,
      market: pickPrimaryMarket(await getOddsForMatch(match.id)),
    })),
  );

  items.sort((a, b) => a.match.startTime.localeCompare(b.match.startTime));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2">
        <h1 className="text-3xl font-extrabold tracking-tighter">라이브</h1>
        <Badge variant="secondary">{items.length}경기 진행중</Badge>
      </div>
      <OddsBoard
        sports={sports}
        items={items}
        groupBySport
        emptyMessage="현재 진행 중인 경기가 없습니다."
      />
    </div>
  );
}
