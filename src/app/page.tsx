import Link from "next/link";

import { getSports, getLiveMatches } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function Home() {
  const [sports, liveMatches] = await Promise.all([getSports(), getLiveMatches()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2">
        <h1 className="text-2xl font-bold tracking-tight">홈</h1>
        <Badge variant="secondary">{liveMatches.length}경기 진행중</Badge>
      </div>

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
