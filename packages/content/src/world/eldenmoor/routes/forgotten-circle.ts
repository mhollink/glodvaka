import type { TravelRouteDefinition } from "@glodvaka/domain";

export const forgottenCircleRoutes = [
  {
    id: "alvheim-to-eldermoor-forgotten-circle",
    fromId: "alvheim",
    toId: "eldermoor-forgotten-circle",
    durationMs: 30000,
  },
] satisfies TravelRouteDefinition[];
