import type { TravelRouteDefinition } from "@glodvaka/domain";

export const winterfangCavernRoutes = [
  {
    id: "stormvale-to-frosthollow-winterfang-cavern",
    fromId: "stormvale",
    toId: "frosthollow-winterfang-cavern",
    durationMs: 20000,
  },
] satisfies TravelRouteDefinition[];
