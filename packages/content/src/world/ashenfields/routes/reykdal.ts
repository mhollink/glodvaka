import type { TravelRouteDefinition } from "@glodvaka/domain";

export const reykdalRoutes = [
  {
    id: "reykdal-to-brandheim",
    fromId: "reykdal",
    toId: "brandheim",
    durationMs: 13_500,
  },
  {
    id: "reykdal-to-cinderbloom-hollow",
    fromId: "reykdal",
    toId: "ashenfields-cinderbloom-hollow",
    durationMs: 12_500,
  },
] satisfies TravelRouteDefinition[];
