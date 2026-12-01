import type { TravelRouteDefinition } from "@glodvaka/domain";

export const redfenRoutes = [
  {
    id: "redfen-to-reykdal",
    fromId: "redfen",
    toId: "reykdal",
    durationMs: 13_500,
  },
  {
    id: "redfen-to-brandheim",
    fromId: "redfen",
    toId: "brandheim",
    durationMs: 13_000,
  },
  {
    id: "redfen-to-coal-mine",
    fromId: "redfen",
    toId: "ashenfields-coal-mine",
    durationMs: 16_000,
  },
] satisfies TravelRouteDefinition[];
