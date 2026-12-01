import type { TravelRouteDefinition } from "@glodvaka/domain";

export const havngardRoutes = [
  {
    id: "havngard-to-ravnvik",
    fromId: "havngard",
    toId: "ravnvik",
    durationMs: 9_500,
  },
  {
    id: "havngard-to-skjoldvik",
    fromId: "havngard",
    toId: "skjoldvik",
    durationMs: 9_000,
  },
] satisfies TravelRouteDefinition[];
