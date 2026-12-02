import type { TravelRouteDefinition } from "@glodvaka/domain";
import { frozenThroneRoutes } from "./frozen-throne";
import { hrafnfellRoutes } from "./hrafnfell";
import { jotunsRestRoutes } from "./jotuns-rest";
import { skarnfellRoutes } from "./skarnfell";
import { skeldvikRoutes } from "./skeldvik";
import { stormvaleRoutes } from "./stormvale";
import { vintergardRoutes } from "./vintergard";
import { winterfangCavernRoutes } from "./winterfang-cavern";
export const routes = [
  ...hrafnfellRoutes,
  ...skarnfellRoutes,
  ...skeldvikRoutes,
  ...stormvaleRoutes,
  ...vintergardRoutes,
  ...winterfangCavernRoutes,
  ...jotunsRestRoutes,
  ...frozenThroneRoutes,
] satisfies TravelRouteDefinition[];
