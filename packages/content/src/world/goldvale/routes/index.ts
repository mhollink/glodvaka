import type { TravelRouteDefinition } from "@glodvaka/domain";
import { eldenvikRoutes } from "./eldenvik";
import { greenhollowRoutes } from "./greenhollow";
import { oakridgeRoutes } from "./oakridge";
import { riverbendRoutes } from "./riverbend";
import { sunmeadRoutes } from "./sunmead";

export const routes = [
  ...eldenvikRoutes,
  ...greenhollowRoutes,
  ...oakridgeRoutes,
  ...riverbendRoutes,
  ...sunmeadRoutes,
] satisfies TravelRouteDefinition[];
