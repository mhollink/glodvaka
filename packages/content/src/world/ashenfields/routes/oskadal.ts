import type { TravelRouteDefinition } from "@glodvaka/domain";

export const oskadalRoutes = [
  {
    id: "oskadal-to-cinderbloom-hollow",
    fromId: "oskadal",
    toId: "ashenfields-cinderbloom-hollow",
    durationMs: 9_000,
  },
  {
    id: "oskadal-to-smouldering-pool",
    fromId: "oskadal",
    toId: "ashenfields-smouldering-pool",
    durationMs: 9_000,
  },
] satisfies TravelRouteDefinition[];
