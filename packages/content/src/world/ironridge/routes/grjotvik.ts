import type { TravelRouteDefinition } from "@glodvaka/domain";

export const grjotvikRoutes = [
  {
    id: "grjotvik-to-sindergard",
    fromId: "grjotvik",
    toId: "sindergard",
    durationMs: 10_500,
  },
  {
    id: "grjotvik-to-ironwood-grove",
    fromId: "grjotvik",
    toId: "ironridge-ironwood-grove",
    durationMs: 9_500,
  },
] satisfies TravelRouteDefinition[];
