import type { TravelRouteDefinition } from "@glodvaka/domain";

export const svartholtRoutes = [
  {
    id: "svartholt-to-smouldering-pool",
    fromId: "svartholt",
    toId: "ashenfields-smouldering-pool",
    durationMs: 16_000,
  },
  {
    id: "svartholt-to-surtr-hollow",
    fromId: "svartholt",
    toId: "ashenfields-surtr-hollow",
    durationMs: 20_500,
  },
] satisfies TravelRouteDefinition[];
