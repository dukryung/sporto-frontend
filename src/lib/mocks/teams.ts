import type { Team } from "@/types";

export const teams = [
  // soccer
  { id: "team-soc-01", name: "FC 한울", shortName: "한울" },
  { id: "team-soc-02", name: "서울 유나이티드", shortName: "서울" },
  { id: "team-soc-03", name: "부산 스파크", shortName: "부산" },
  { id: "team-soc-04", name: "대구 라이온즈", shortName: "대구" },
  { id: "team-soc-05", name: "인천 팔콘스", shortName: "인천" },
  { id: "team-soc-06", name: "광주 스톰", shortName: "광주" },
  // baseball
  { id: "team-bb-01", name: "서울 베어스", shortName: "베어스" },
  { id: "team-bb-02", name: "부산 돌핀스", shortName: "돌핀스" },
  { id: "team-bb-03", name: "대전 이글스", shortName: "이글스" },
  { id: "team-bb-04", name: "인천 와이번스", shortName: "와이번스" },
  // basketball
  { id: "team-bk-01", name: "서울 선더", shortName: "선더" },
  { id: "team-bk-02", name: "부산 자이언츠", shortName: "자이언츠" },
  { id: "team-bk-03", name: "대구 스카이", shortName: "스카이" },
  { id: "team-bk-04", name: "창원 코메츠", shortName: "코메츠" },
  // volleyball
  { id: "team-vb-01", name: "인천 블레이드", shortName: "블레이드" },
  { id: "team-vb-02", name: "수원 위너스", shortName: "위너스" },
  { id: "team-vb-03", name: "천안 로드러너", shortName: "로드러너" },
  { id: "team-vb-04", name: "대전 스파이커스", shortName: "스파이커스" },
] satisfies Team[];
