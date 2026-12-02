import type { TravelRouteDefinition } from "@glodvaka/domain";
import { brokenPickMineRoutes } from "./broken-pick-mine";
import { cragfangPassRoutes } from "./cragfang-pass";
import { forgottenForgeRoutes } from "./forgotten-forge";
import { grjotvikRoutes } from "./grjotvik";
import { sindergardRoutes } from "./sindergard";
import { stonehallRuinsRoutes } from "./stonehall-ruins";
import { stonehelmRoutes } from "./stonehelm";
export const routes = [
  ...grjotvikRoutes,
  ...sindergardRoutes,
  ...stonehelmRoutes,
  ...cragfangPassRoutes,
  ...brokenPickMineRoutes,
  ...stonehallRuinsRoutes,
  ...forgottenForgeRoutes,
] satisfies TravelRouteDefinition[];
