import type { TravelRouteDefinition } from "@glodvaka/domain";

export const fiskebyRoutes = [
  {
    id: "fiskeby-to-havngard",
    fromId: "fiskeby",
    toId: "havngard",
    durationMs: 9_500,
  },
  {
    id: "fiskeby-to-saltwater-cove",
    fromId: "fiskeby",
    toId: "westshore-saltwater-cove",
    durationMs: 7_000,
  },
  {
    id: "fiskeby-to-whitebark-woods",
    fromId: "fiskeby",
    toId: "westshore-whitebark-woods",
    durationMs: 11_500,
  },
  {
    id: "saltwater-cove-to-greywater-coast",
    fromId: "westshore-saltwater-cove",
    toId: "westshore-greywater-coast",
    durationMs: 13_000,
  },
] satisfies TravelRouteDefinition[];
