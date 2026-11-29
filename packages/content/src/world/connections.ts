import type { TravelRouteDefinition } from "@runemark/domain";

export const regionConnections = [
  {
    id: "oakridge-to-xyz-border-town",
    fromId: "oakridge",
    toId: "xyz-border-town",
    durationMs: 30_000,
  },
] satisfies readonly TravelRouteDefinition[];
