import type { TravelRouteDefinition } from "@glodvaka/domain";
import { hrafnfellRoutes } from "./hrafnfell";
import { skarnfellRoutes } from "./skarnfell";
import { skeldvikRoutes } from "./skeldvik";
import { stormvaleRoutes } from "./stormvale";
import { vintergardRoutes } from "./vintergard";

export const routes = [
  ...hrafnfellRoutes,
  ...skarnfellRoutes,
  ...skeldvikRoutes,
  ...stormvaleRoutes,
  ...vintergardRoutes,
] satisfies TravelRouteDefinition[];
