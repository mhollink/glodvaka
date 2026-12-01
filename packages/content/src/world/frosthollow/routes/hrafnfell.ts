import type { TravelRouteDefinition } from "@glodvaka/domain";

export const hrafnfellRoutes = [
  {
    id: "hrafnfell-to-vintergard",
    fromId: "hrafnfell",
    toId: "vintergard",
    durationMs: 12_500,
  },
  {
    id: "hrafnfell-to-frostsilver-mine",
    fromId: "hrafnfell",
    toId: "frosthollow-frostsilver-mine",
    durationMs: 15_000,
  },
  {
    id: "hrafnfell-to-rimewood-forest",
    fromId: "hrafnfell",
    toId: "frosthollow-rimewood-forest",
    durationMs: 9_500,
  },
] satisfies TravelRouteDefinition[];
