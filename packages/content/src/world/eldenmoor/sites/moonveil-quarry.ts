import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const moonveilQuarry = {
  id: "eldermoor-moonveil-quarry",
  name: "Moonveil Quarry",
  regionId: eldermoor.id,
  activityIds: ["mine-silver"],
} satisfies ActivitySiteDefinition;
