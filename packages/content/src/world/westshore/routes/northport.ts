import type { TravelRouteDefinition } from "@glodvaka/domain";

export const northportRoutes = [
  {
    id: "northport-to-havngard",
    fromId: "northport",
    toId: "havngard",
    durationMs: 9_000,
  },
  {
    id: "northport-to-whitebark-woods",
    fromId: "northport",
    toId: "westshore-whitebark-woods",
    durationMs: 5_000,
  },
  {
    id: "northport-to-silverstream",
    fromId: "northport",
    toId: "westshore-silverstream",
    durationMs: 12_000,
  },
] satisfies TravelRouteDefinition[];
