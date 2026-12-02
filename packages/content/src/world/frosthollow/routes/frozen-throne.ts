import type { TravelRouteDefinition } from "@glodvaka/domain";

export const frozenThroneRoutes = [
  {
    id: "stormvale-to-frosthollow-frozen-throne",
    fromId: "stormvale",
    toId: "frosthollow-frozen-throne",
    durationMs: 45000,
  },
] satisfies TravelRouteDefinition[];
