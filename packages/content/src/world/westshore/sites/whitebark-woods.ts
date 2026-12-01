import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const whitebarkWoods = {
  activityIds: ["chop-birch"],
  id: "westshore-whitebark-woods",
  name: "Whitebark Woods",
  regionId: westshore.id,
} satisfies ActivitySiteDefinition;
