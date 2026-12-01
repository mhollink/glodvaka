import type { TravelRouteDefinition } from "@glodvaka/domain";

export const vintergardRoutes = [
  {
    id: "vintergard-to-skarnfell",
    fromId: "vintergard",
    toId: "skarnfell",
    durationMs: 11_000,
  },
  {
    id: "vintergard-to-skeldvik",
    fromId: "vintergard",
    toId: "skeldvik",
    durationMs: 12_000,
  },
  {
    id: "vintergard-to-silver-mine",
    fromId: "vintergard",
    toId: "frosthollow-silver-mine",
    durationMs: 10_000,
  },
] satisfies TravelRouteDefinition[];
