import type { TravelRouteDefinition } from "@glodvaka/domain";

export const stonehelmRoutes = [
  {
    id: "stonehelm-to-grjotvik",
    fromId: "stonehelm",
    toId: "grjotvik",
    durationMs: 10_000,
  },
  {
    id: "stonehelm-to-black-iron-site",
    fromId: "stonehelm",
    toId: "ironridge-black-iron-site",
    durationMs: 8_000,
  },
  {
    id: "stonehelm-to-ironwood-grove",
    fromId: "stonehelm",
    toId: "ironridge-ironwood-grove",
    durationMs: 8_500,
  },
  {
    id: "stonehelm-to-stonebriar-hills",
    fromId: "stonehelm",
    toId: "ironridge-stonebriar-hills",
    durationMs: 10_000,
  },
] satisfies TravelRouteDefinition[];
