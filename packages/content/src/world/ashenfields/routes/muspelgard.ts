import type { TravelRouteDefinition } from "@glodvaka/domain";

export const muspelgardRoutes = [
  {
    id: "muspelgard-to-surtr-hollow",
    fromId: "muspelgard",
    toId: "ashenfields-surtr-hollow",
    durationMs: 15_500,
  },
] satisfies TravelRouteDefinition[];
