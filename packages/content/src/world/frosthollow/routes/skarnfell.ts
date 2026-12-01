import type { TravelRouteDefinition } from "@glodvaka/domain";

export const skarnfellRoutes = [
  {
    id: "skarnfell-to-skeldvik",
    fromId: "skarnfell",
    toId: "skeldvik",
    durationMs: 13_000,
  },
  {
    id: "skarnfell-to-silverpeak-fjord",
    fromId: "skarnfell",
    toId: "frosthollow-silverpeak-fjord",
    durationMs: 12_000,
  },
] satisfies TravelRouteDefinition[];
