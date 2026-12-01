import type { TravelRouteDefinition } from "@glodvaka/domain";

export const ravnvikRoutes = [
  {
    id: "ravnvik-to-skjoldvik",
    fromId: "ravnvik",
    toId: "skjoldvik",
    durationMs: 9_000,
  },
  {
    id: "ravnvik-to-greywater-coast",
    fromId: "ravnvik",
    toId: "westshore-greywater-coast",
    durationMs: 7_500,
  },
] satisfies TravelRouteDefinition[];
