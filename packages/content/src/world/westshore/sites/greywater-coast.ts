import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const greywaterCoast = {
  activityIds: [
    "catch-herring",
    "catch-cod",
    "catch-halibut",
    "gather-dulse",
    "gather-kelp",
  ],
  id: "westshore-greywater-coast",
  name: "Greywater Coast",
  regionId: westshore.id,
} satisfies ActivitySiteDefinition;
