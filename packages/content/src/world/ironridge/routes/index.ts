import type { TravelRouteDefinition } from "@glodvaka/domain";
import { grjotvikRoutes } from "./grjotvik";
import { sindergardRoutes } from "./sindergard";
import { stonehelmRoutes } from "./stonehelm";

export const routes = [
  ...grjotvikRoutes,
  ...sindergardRoutes,
  ...stonehelmRoutes,
] satisfies TravelRouteDefinition[];
