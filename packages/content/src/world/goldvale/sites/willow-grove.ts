import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const willowGrove = {
  id: "goldvale-willow-grove",
  name: "Willow Grove",
  regionId: goldvale.id,
  activityIds: ["chop-willow"],
} satisfies ActivitySiteDefinition;
