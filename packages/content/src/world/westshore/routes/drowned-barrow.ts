import type { TravelRouteDefinition } from "@glodvaka/domain";

export const drownedBarrowRoutes = [
  {
    id: "havngard-to-westshore-drowned-barrow",
    fromId: "havngard",
    toId: "westshore-drowned-barrow",
    durationMs: 26000,
  },
] satisfies TravelRouteDefinition[];
