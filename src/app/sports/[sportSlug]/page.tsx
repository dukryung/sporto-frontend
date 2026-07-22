import { notFound } from "next/navigation";

import { getMatchesBySport, getOddsForMatch, getSportBySlug, getSports } from "@/lib/data";
import { OddsBoard, pickPrimaryMarket, type MatchWithMarket } from "@/components/odds/odds-board";
import type { MatchStatus, SportSlug } from "@/types";

const STATUS_ORDER: Record<MatchStatus, number> = { live: 0, upcoming: 1, finished: 2 };

interface SportPageProps {
  params: Promise<{ sportSlug: string }>;
}

export default async function SportPage({ params }: SportPageProps) {
  const { sportSlug } = await params;
  const sport = await getSportBySlug(sportSlug as SportSlug);

  if (!sport) {
    notFound();
  }

  const [sports, matches] = await Promise.all([getSports(), getMatchesBySport(sport.slug)]);

  const items: MatchWithMarket[] = await Promise.all(
    matches.map(async (match) => ({
      match,
      market: pickPrimaryMarket(await getOddsForMatch(match.id)),
    })),
  );

  items.sort((a, b) => {
    const statusDiff = STATUS_ORDER[a.match.status] - STATUS_ORDER[b.match.status];
    if (statusDiff !== 0) return statusDiff;
    return a.match.startTime.localeCompare(b.match.startTime);
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold tracking-tighter">{sport.name}</h1>
      <OddsBoard sports={sports} items={items} emptyMessage="예정된 경기가 없습니다." />
    </div>
  );
}
