import type { TravelRouteDefinition } from "@glodvaka/domain";

export const skjoldvikRoutes = [
  {
    id: "skjoldvik-to-sundby",
    fromId: "skjoldvik",
    toId: "sundby",
    durationMs: 7_500,
  },
] satisfies TravelRouteDefinition[];
