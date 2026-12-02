import type { TravelRouteDefinition } from "@glodvaka/domain";

export const stonehallRuinsRoutes = [
  {
    id: "stonehelm-to-ironridge-stonehall-ruins",
    fromId: "stonehelm",
    toId: "ironridge-stonehall-ruins",
    durationMs: 25000,
  },
] satisfies TravelRouteDefinition[];
