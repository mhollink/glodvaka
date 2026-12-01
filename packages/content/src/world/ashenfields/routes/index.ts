import type { TravelRouteDefinition } from "@glodvaka/domain";
import { brandheimRoutes } from "./brandheim";
import { muspelgardRoutes } from "./muspelgard";
import { oskadalRoutes } from "./oskadal";
import { redfenRoutes } from "./redfen";
import { reykdalRoutes } from "./reykdal";
import { svartholtRoutes } from "./svartholt";

export const routes = [
  ...brandheimRoutes,
  ...muspelgardRoutes,
  ...oskadalRoutes,
  ...redfenRoutes,
  ...reykdalRoutes,
  ...svartholtRoutes,
] satisfies TravelRouteDefinition[];
