import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const mossveilWoods = {
  id: "eldermoor-mossveil-woods",
  name: "Mossveil Woods",
  regionId: eldermoor.id,
  activityIds: ["chop-oak", "chop-yew", "gather-morel", "gather-chanterelle"],
} satisfies ActivitySiteDefinition;
