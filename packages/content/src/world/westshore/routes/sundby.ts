import type { TravelRouteDefinition } from "@glodvaka/domain";

export const sundbyRoutes = [
  {
    id: "sundby-to-silverstream",
    fromId: "sundby",
    toId: "westshore-silverstream",
    durationMs: 11_000,
  },
  {
    id: "sundby-to-windveil-grove",
    fromId: "sundby",
    toId: "westshore-windveil-grove",
    durationMs: 16_000,
  },
] satisfies TravelRouteDefinition[];
