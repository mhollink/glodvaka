import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const saltwindCove = {
  activityIds: [
    "catch-flounder",
    "catch-herring",
    "catch-cod",
    "gather-dulse",
    "gather-sea-lettuce",
    "fight-giant-crab",
  ],
  id: "westshore-saltwater-cove",
  name: "Saltwind Cove",
  regionId: westshore.id,
} satisfies ActivitySiteDefinition;
