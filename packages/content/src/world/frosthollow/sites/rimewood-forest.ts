import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const rimewoodForest = {
  activityIds: [
    "chop-pine",
    "gather-cloudberries",
    "fight-frost-wolf",
    "fight-snow-bear",
  ],
  id: "frosthollow-rimewood-forest",
  name: "Rimewood Forest",
  regionId: frosthollow.id,
} satisfies ActivitySiteDefinition;
