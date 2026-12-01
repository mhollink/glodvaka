import type { TravelRouteDefinition } from "@glodvaka/domain";

export const alvheimRoutes = [
  {
    id: "alvheim-to-stillwater",
    fromId: "alvheim",
    toId: "eldermoor-stillwater",
    durationMs: 13_000,
  },
  {
    id: "alvheim-to-mossveil-woods",
    fromId: "alvheim",
    toId: "eldermoor-mossveil-woods",
    durationMs: 11_000,
  },
] satisfies TravelRouteDefinition[];
