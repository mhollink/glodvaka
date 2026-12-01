import type { TravelRouteDefinition } from "@glodvaka/domain";

export const thornbridgeRoutes = [
  {
    id: "thornbridge-to-myrheim",
    fromId: "thornbridge",
    toId: "myrheim",
    durationMs: 18_000,
  },
  {
    id: "thornbridge-to-mosswater",
    fromId: "thornbridge",
    toId: "eldermoor-mosswater",
    durationMs: 11_500,
  },
  {
    id: "thornbridge-to-moonveil-quarry",
    fromId: "thornbridge",
    toId: "eldermoor-moonveil-quarry",
    durationMs: 16_000,
  },
] satisfies TravelRouteDefinition[];
