import type { TravelRouteDefinition } from "@glodvaka/domain";
import { drownedBarrowRoutes } from "./drowned-barrow";
import { fiskebyRoutes } from "./fiskeby";
import { havngardRoutes } from "./havngard";
import { northportRoutes } from "./northport";
import { raidersLandingRoutes } from "./raiders-landing";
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
  ...raidersLandingRoutes,
  ...drownedBarrowRoutes,
] satisfies TravelRouteDefinition[];
