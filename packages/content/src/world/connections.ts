import type { TravelRouteDefinition } from "@glodvaka/domain";

export const regionConnections = [
  {
    id: "greenhollow-to-stormvale",
    fromId: "greenhollow",
    toId: "stormvale",
    durationMs: 40_000,
  },
  {
    id: "greenhollow-to-northport",
    fromId: "greenhollow",
    toId: "northport",
    durationMs: 30_000,
  },
  {
    id: "riverbend-to-stonehelm",
    fromId: "riverbend",
    toId: "stonehelm",
    durationMs: 30_000,
  },
  {
    id: "oakridge-to-thornbridge",
    fromId: "oakridge",
    toId: "thornbridge",
    durationMs: 35_000,
  },
  {
    id: "sunmead-to-redfen",
    fromId: "sunmead",
    toId: "redfen",
    durationMs: 45_000,
  },
] satisfies readonly TravelRouteDefinition[];
