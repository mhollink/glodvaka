import type { TravelRouteDefinition } from "@glodvaka/domain";

export const regionConnections = [
  {
    id: "greenhollow-to-stormvale",
    fromId: "greenhollow",
    toId: "stormvale",
    durationMs: 140_000,
  },
  {
    id: "greenhollow-to-northport",
    fromId: "greenhollow",
    toId: "northport",
    durationMs: 160_000,
  },
  {
    id: "riverbend-to-stonehelm",
    fromId: "riverbend",
    toId: "stonehelm",
    durationMs: 145_000,
  },
  {
    id: "oakridge-to-thornbridge",
    fromId: "oakridge",
    toId: "thornbridge",
    durationMs: 135_000,
  },
  {
    id: "sunmead-to-redfen",
    fromId: "sunmead",
    toId: "redfen",
    durationMs: 145_000,
  },
  {
    id: "reykdal-to-windveil-grove",
    fromId: "reykdal",
    toId: "westshore-windveil-grove",
    durationMs: 150_000,
  },
  {
    id: "rimewood-forest-to-whitebark-woods",
    fromId: "frosthollow-rimewood-forest",
    toId: "westshore-whitebark-woods",
    durationMs: 190_000,
  },
  {
    id: "stonepine-woods-to-mossveil-woods",
    fromId: "ironridge-stonepine-woods",
    toId: "eldermoor-mossveil-woods",
    durationMs: 200_000,
  },

  {
    id: "muspelgard-to-duskgrove",
    fromId: "muspelgard",
    toId: "eldermoor-duskgrove",
    durationMs: 130_000,
  },
] satisfies readonly TravelRouteDefinition[];
