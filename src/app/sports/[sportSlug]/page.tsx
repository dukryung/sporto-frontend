import { notFound } from "next/navigation";

import { OddsBoard } from "@/components/odds/odds-board";
import { getMatchesBySport, getOddsForMatch, getSportBySlug, getSports } from "@/lib/data";
import type { SportSlug } from "@/types";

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
  const entries = await Promise.all(
    matches.map(async (match) => ({ match, markets: await getOddsForMatch(match.id) })),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold tracking-tight">{sport.name}</h1>
      <OddsBoard
        sports={sports}
        entries={entries}
        emptyMessage="예정되거나 진행 중인 경기가 없습니다."
      />
    </div>
  );
}
