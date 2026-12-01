import type { TravelRouteDefinition } from "@glodvaka/domain";

export const stormvaleRoutes = [
  {
    id: "stormvale-to-hrafnfell",
    fromId: "stormvale",
    toId: "hrafnfell",
    durationMs: 11_000,
  },
  {
    id: "stormvale-to-skarnfell",
    fromId: "stormvale",
    toId: "skarnfell",
    durationMs: 12_500,
  },
  {
    id: "stormvale-to-rimewood-forest",
    fromId: "stormvale",
    toId: "frosthollow-rimewood-forest",
    durationMs: 12_000,
  },
] satisfies TravelRouteDefinition[];
