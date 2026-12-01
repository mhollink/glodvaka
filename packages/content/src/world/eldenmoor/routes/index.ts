import type { TravelRouteDefinition } from "@glodvaka/domain";
import { alvheimRoutes } from "./alvheim";
import { myrheimRoutes } from "./myrheim";
import { thornbridgeRoutes } from "./thornbridge";
import { yggardRoutes } from "./yggard";

export const routes = [
  ...alvheimRoutes,
  ...myrheimRoutes,
  ...thornbridgeRoutes,
  ...yggardRoutes,
] satisfies TravelRouteDefinition[];
