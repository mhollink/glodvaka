import type { TravelRouteDefinition } from "@glodvaka/domain";

export const raidersLandingRoutes = [
  {
    id: "havngard-to-westshore-raiders-landing",
    fromId: "havngard",
    toId: "westshore-raiders-landing",
    durationMs: 14000,
  },
] satisfies TravelRouteDefinition[];
