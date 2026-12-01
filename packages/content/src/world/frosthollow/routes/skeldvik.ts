import type { TravelRouteDefinition } from "@glodvaka/domain";

export const skeldvikRoutes = [
  {
    id: "skeldvik-to-silverpeak-fjord",
    fromId: "skeldvik",
    toId: "frosthollow-silverpeak-fjord",
    durationMs: 13_500,
  },
] satisfies TravelRouteDefinition[];
