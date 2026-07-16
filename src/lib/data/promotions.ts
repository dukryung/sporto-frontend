import type { Promotion } from "@/types";
import { promotions } from "@/lib/mocks/promotions";

export async function getPromotions(): Promise<Promotion[]> {
  return [...promotions].sort((a, b) => a.startDate.localeCompare(b.startDate));
}
