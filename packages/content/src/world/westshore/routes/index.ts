import type { TravelRouteDefinition } from "@glodvaka/domain";
import { fiskebyRoutes } from "./fiskeby";
import { havngardRoutes } from "./havngard";
import { northportRoutes } from "./northport";
import { ravnvikRoutes } from "./ravnvik";
import { skjoldvikRoutes } from "./skjoldvik";
import { sundbyRoutes } from "./sundby";

export const routes = [
  ...fiskebyRoutes,
  ...havngardRoutes,
  ...northportRoutes,
  ...ravnvikRoutes,
  ...skjoldvikRoutes,
  ...sundbyRoutes,
] satisfies TravelRouteDefinition[];
