import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const stonepineWoods = {
  activityIds: ["chop-pine"],
  id: "ironridge-stonepine-woods",
  name: "Stonepine Woods",
  regionId: ironridge.id,
} satisfies ActivitySiteDefinition;
