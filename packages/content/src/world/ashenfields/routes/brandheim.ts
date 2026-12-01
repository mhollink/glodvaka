import type { TravelRouteDefinition } from "@glodvaka/domain";

export const brandheimRoutes = [
  {
    id: "brandheim-to-svartholt",
    fromId: "brandheim",
    toId: "svartholt",
    durationMs: 13_000,
  },
  {
    id: "brandheim-to-muspelgard",
    fromId: "brandheim",
    toId: "muspelgard",
    durationMs: 19_000,
  },
  {
    id: "brandheim-to-coal-mine",
    fromId: "brandheim",
    toId: "ashenfields-coal-mine",
    durationMs: 11_000,
  },
] satisfies TravelRouteDefinition[];
