import type { TravelRouteDefinition } from "@glodvaka/domain";

export const myrheimRoutes = [
  {
    id: "myrheim-to-mosswater",
    fromId: "myrheim",
    toId: "eldermoor-mosswater",
    durationMs: 9_000,
  },
  {
    id: "myrheim-to-duskgrove",
    fromId: "myrheim",
    toId: "eldermoor-duskgrove",
    durationMs: 10_000,
  },
  {
    id: "myrheim-to-elderwild",
    fromId: "myrheim",
    toId: "eldermoor-elderwild",
    durationMs: 12_500,
  },
  {
    id: "myrheim-to-stillwater",
    fromId: "myrheim",
    toId: "eldermoor-stillwater",
    durationMs: 17_500,
  },
] satisfies TravelRouteDefinition[];
