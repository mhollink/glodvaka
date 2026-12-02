import type { TravelRouteDefinition } from "@glodvaka/domain";

export const jotunsRestRoutes = [
  {
    id: "skeldvik-to-frosthollow-jotuns-rest",
    fromId: "skeldvik",
    toId: "frosthollow-jotuns-rest",
    durationMs: 30000,
  },
] satisfies TravelRouteDefinition[];
