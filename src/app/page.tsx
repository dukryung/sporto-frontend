import { Badge } from "@/components/ui/badge";
import { OddsBoard } from "@/components/odds/odds-board";
import { getMatchesBySport, getOddsForMatch, getSports } from "@/lib/data";
import type { MatchStatus } from "@/types";

const STATUS_PRIORITY: Record<MatchStatus, number> = { live: 0, upcoming: 1, finished: 2 };

export default async function Home() {
  const sports = await getSports();
  const matchesBySport = await Promise.all(
    sports.map((sport) => getMatchesBySport(sport.slug)),
  );
  const matches = matchesBySport
    .flat()
    .filter((match) => match.status !== "finished")
    .sort(
      (a, b) =>
        STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status] ||
        a.startTime.localeCompare(b.startTime),
    );

  const entries = await Promise.all(
    matches.map(async (match) => ({ match, markets: await getOddsForMatch(match.id) })),
  );
  const liveCount = matches.filter((match) => match.status === "live").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">오즈보드</h1>
        {liveCount > 0 && <Badge variant="secondary">{liveCount}경기 진행중</Badge>}
      </div>

      <OddsBoard
        sports={sports}
        entries={entries}
        groupBySport
        emptyMessage="진행 중이거나 예정된 경기가 없습니다."
      />
    </div>
  );
}
