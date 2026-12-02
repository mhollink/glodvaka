import type { TravelRouteDefinition } from "@glodvaka/domain";

export const forgottenForgeRoutes = [
  {
    id: "stonehelm-to-ironridge-forgotten-forge",
    fromId: "stonehelm",
    toId: "ironridge-forgotten-forge",
    durationMs: 40000,
  },
] satisfies TravelRouteDefinition[];
