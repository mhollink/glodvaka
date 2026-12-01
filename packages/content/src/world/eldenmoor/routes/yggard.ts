import type { TravelRouteDefinition } from "@glodvaka/domain";

export const yggardRoutes = [
  {
    id: "yggard-to-mosswater",
    fromId: "yggard",
    toId: "eldermoor-mosswater",
    durationMs: 9_000,
  },
  {
    id: "yggard-to-moonveil-quarry",
    fromId: "yggard",
    toId: "eldermoor-moonveil-quarry",
    durationMs: 9_000,
  },
  {
    id: "yggard-to-alvheim",
    fromId: "yggard",
    toId: "alvheim",
    durationMs: 12_500,
  },
] satisfies TravelRouteDefinition[];
