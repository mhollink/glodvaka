import type { TravelRouteDefinition } from "@glodvaka/domain";
import { alvheimRoutes } from "./alvheim";
import { forgottenCircleRoutes } from "./forgotten-circle";
import { hollowrootSanctuaryRoutes } from "./hollowroot-sanctuary";
import { myrheimRoutes } from "./myrheim";
import { thornbridgeRoutes } from "./thornbridge";
import { yggardRoutes } from "./yggard";
export const routes = [
  ...alvheimRoutes,
  ...myrheimRoutes,
  ...thornbridgeRoutes,
  ...yggardRoutes,
  ...hollowrootSanctuaryRoutes,
  ...forgottenCircleRoutes,
] satisfies TravelRouteDefinition[];
