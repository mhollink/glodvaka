import type { TravelRouteDefinition } from "@glodvaka/domain";

export const sindergardRoutes = [
  {
    id: "sindergard-to-stonebriar-hills",
    fromId: "sindergard",
    toId: "ironridge-stonebriar-hills",
    durationMs: 10_000,
  },
  {
    id: "sindergard-to-coal-mine",
    fromId: "ironridge-stonebriar-hills",
    toId: "ironridge-coal-mine",
    durationMs: 14_500,
  },
  {
    id: "sindergard-to-stonepine-woods",
    fromId: "sindergard",
    toId: "ironridge-stonepine-woods",
    durationMs: 10_000,
  },
] satisfies TravelRouteDefinition[];
