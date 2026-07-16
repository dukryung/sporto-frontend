import type { Sport, SportSlug } from "@/types";
import { sports } from "@/lib/mocks";

export async function getSports(): Promise<Sport[]> {
  return [...sports].sort((a, b) => a.order - b.order);
}

export async function getSportBySlug(slug: SportSlug): Promise<Sport | undefined> {
  return sports.find((sport) => sport.slug === slug);
}
