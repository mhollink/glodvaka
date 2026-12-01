import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const reimwoodForest = {
  activityIds: ["chop-pine"],
  id: "frosthollow-reimwood-forest",
  name: "Rimewood Forest",
  regionId: frosthollow.id,
} satisfies ActivitySiteDefinition;
