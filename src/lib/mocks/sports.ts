import type { Sport } from "@/types";

export const sports = [
  { id: "sport-soccer", slug: "soccer", name: "축구", icon: "circle", order: 1 },
  { id: "sport-baseball", slug: "baseball", name: "야구", icon: "circle-dot", order: 2 },
  { id: "sport-basketball", slug: "basketball", name: "농구", icon: "circle", order: 3 },
  { id: "sport-volleyball", slug: "volleyball", name: "배구", icon: "circle", order: 4 },
] satisfies Sport[];
