import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const silverstream = {
  activityIds: ["catch-pike", "catch-herring", "catch-salmon"],
  id: "westshore-silverstream",
  name: "The Silverstream",
  regionId: westshore.id,
} satisfies ActivitySiteDefinition;
