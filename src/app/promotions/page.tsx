import { Sparkles } from "lucide-react";

import { getPromotions } from "@/lib/data/promotions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function PromotionsPage() {
  const promotions = await getPromotions();

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-extrabold tracking-tighter">프로모션</h1>

      {promotions.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {promotions.map((promotion) => (
            <Card key={promotion.id} className="border-t-2 border-t-gold">
              <CardHeader>
                <Badge variant="gold" className="w-fit">
                  <Sparkles />
                  이벤트
                </Badge>
                <CardTitle>{promotion.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-sm text-muted-foreground">{promotion.description}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(promotion.startDate)} – {formatDate(promotion.endDate)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">진행 중인 프로모션이 없습니다.</p>
      )}
    </div>
  );
}
