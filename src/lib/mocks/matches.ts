import type { Match } from "@/types";
import { teams } from "./teams";

const teamById = (id: string) => {
  const team = teams.find((t) => t.id === id);
  if (!team) throw new Error(`Unknown mock team id: ${id}`);
  return team;
};

const hoursFromNow = (hours: number) =>
  new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();

export const matches = [
  // soccer — K리그1
  {
    id: "match-soc-01",
    sportId: "sport-soccer",
    leagueName: "K리그1",
    homeTeam: teamById("team-soc-01"),
    awayTeam: teamById("team-soc-02"),
    startTime: hoursFromNow(-2),
    status: "finished",
  },
  {
    id: "match-soc-02",
    sportId: "sport-soccer",
    leagueName: "K리그1",
    homeTeam: teamById("team-soc-03"),
    awayTeam: teamById("team-soc-04"),
    startTime: hoursFromNow(-0.5),
    status: "live",
    liveScore: { home: 1, away: 1, clock: "67'" },
  },
  {
    id: "match-soc-03",
    sportId: "sport-soccer",
    leagueName: "K리그1",
    homeTeam: teamById("team-soc-05"),
    awayTeam: teamById("team-soc-06"),
    startTime: hoursFromNow(5),
    status: "upcoming",
  },
  {
    id: "match-soc-04",
    sportId: "sport-soccer",
    leagueName: "K리그1",
    homeTeam: teamById("team-soc-02"),
    awayTeam: teamById("team-soc-05"),
    startTime: hoursFromNow(28),
    status: "upcoming",
  },
  // baseball — KBO
  {
    id: "match-bb-01",
    sportId: "sport-baseball",
    leagueName: "KBO",
    homeTeam: teamById("team-bb-01"),
    awayTeam: teamById("team-bb-02"),
    startTime: hoursFromNow(-3),
    status: "finished",
  },
  {
    id: "match-bb-02",
    sportId: "sport-baseball",
    leagueName: "KBO",
    homeTeam: teamById("team-bb-03"),
    awayTeam: teamById("team-bb-04"),
    startTime: hoursFromNow(-1),
    status: "live",
    liveScore: { home: 4, away: 2, clock: "7회말" },
  },
  {
    id: "match-bb-03",
    sportId: "sport-baseball",
    leagueName: "KBO",
    homeTeam: teamById("team-bb-02"),
    awayTeam: teamById("team-bb-03"),
    startTime: hoursFromNow(6),
    status: "upcoming",
  },
  {
    id: "match-bb-04",
    sportId: "sport-baseball",
    leagueName: "KBO",
    homeTeam: teamById("team-bb-01"),
    awayTeam: teamById("team-bb-04"),
    startTime: hoursFromNow(30),
    status: "upcoming",
  },
  // basketball — KBL
  {
    id: "match-bk-01",
    sportId: "sport-basketball",
    leagueName: "KBL",
    homeTeam: teamById("team-bk-01"),
    awayTeam: teamById("team-bk-02"),
    startTime: hoursFromNow(-0.3),
    status: "live",
    liveScore: { home: 58, away: 61, clock: "3Q 04:12" },
  },
  {
    id: "match-bk-02",
    sportId: "sport-basketball",
    leagueName: "KBL",
    homeTeam: teamById("team-bk-03"),
    awayTeam: teamById("team-bk-04"),
    startTime: hoursFromNow(8),
    status: "upcoming",
  },
  {
    id: "match-bk-03",
    sportId: "sport-basketball",
    leagueName: "KBL",
    homeTeam: teamById("team-bk-02"),
    awayTeam: teamById("team-bk-03"),
    startTime: hoursFromNow(32),
    status: "upcoming",
  },
  // volleyball — V리그
  {
    id: "match-vb-01",
    sportId: "sport-volleyball",
    leagueName: "V리그",
    homeTeam: teamById("team-vb-01"),
    awayTeam: teamById("team-vb-02"),
    startTime: hoursFromNow(3),
    status: "upcoming",
  },
  {
    id: "match-vb-02",
    sportId: "sport-volleyball",
    leagueName: "V리그",
    homeTeam: teamById("team-vb-03"),
    awayTeam: teamById("team-vb-04"),
    startTime: hoursFromNow(9),
    status: "upcoming",
  },
  {
    id: "match-vb-03",
    sportId: "sport-volleyball",
    leagueName: "V리그",
    homeTeam: teamById("team-vb-02"),
    awayTeam: teamById("team-vb-04"),
    startTime: hoursFromNow(33),
    status: "upcoming",
  },
] satisfies Match[];
