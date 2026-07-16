import type { Promotion } from "@/types";

export const promotions = [
  {
    id: "promo-welcome",
    title: "신규 가입 축하 프로모션",
    description: "지금 가입하면 첫 베팅 보너스를 드립니다.",
    startDate: "2026-07-01T00:00:00.000Z",
    endDate: "2026-07-31T23:59:59.000Z",
  },
  {
    id: "promo-summer-soccer",
    title: "여름맞이 축구 베팅 이벤트",
    description: "K리그1 경기 베팅 시 오즈 부스트 혜택을 받아보세요.",
    startDate: "2026-07-10T00:00:00.000Z",
    endDate: "2026-08-10T23:59:59.000Z",
  },
  {
    id: "promo-baseball-cashback",
    title: "KBO 캐시백 이벤트",
    description: "야구 베팅 낙첨 시 일부 금액을 캐시백으로 돌려드립니다.",
    startDate: "2026-07-15T00:00:00.000Z",
    endDate: "2026-09-01T23:59:59.000Z",
  },
  {
    id: "promo-basketball-combo",
    title: "농구 콤보 베팅 부스트",
    description: "농구 콤보 베팅 적중 시 추가 배당을 제공합니다.",
    startDate: "2026-06-20T00:00:00.000Z",
    endDate: "2026-07-20T23:59:59.000Z",
  },
] satisfies Promotion[];
