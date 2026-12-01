import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const silverpeakMine = {
  id: "frosthollow-silver-mine",
  name: "Silverpeak Mine",
  regionId: frosthollow.id,
  activityIds: ["mine-silver"],
} satisfies ActivitySiteDefinition;
