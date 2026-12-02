import type { TravelRouteDefinition } from "@glodvaka/domain";
import { brandheimRoutes } from "./brandheim";
import { cinderWastesRoutes } from "./cinder-wastes";
import { eternalCrucibleRoutes } from "./eternal-crucible";
import { muspelgardRoutes } from "./muspelgard";
import { oskadalRoutes } from "./oskadal";
import { redfenRoutes } from "./redfen";
import { reykdalRoutes } from "./reykdal";
import { scorchedCitadelRoutes } from "./scorched-citadel";
import { svartholtRoutes } from "./svartholt";
export const routes = [
  ...brandheimRoutes,
  ...muspelgardRoutes,
  ...oskadalRoutes,
  ...redfenRoutes,
  ...reykdalRoutes,
  ...svartholtRoutes,
  ...cinderWastesRoutes,
  ...scorchedCitadelRoutes,
  ...eternalCrucibleRoutes,
] satisfies TravelRouteDefinition[];
