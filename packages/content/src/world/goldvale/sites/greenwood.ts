import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const greenwood = {
  id: "goldvale-greenwood",
  name: "The Greenwoods",
  regionId: goldvale.id,
  activityIds: [
    "chop-oak",
    "fight-black-bear",
    "fight-forest-spider",
    "fight-giant-spider",
  ],
} satisfies ActivitySiteDefinition;
