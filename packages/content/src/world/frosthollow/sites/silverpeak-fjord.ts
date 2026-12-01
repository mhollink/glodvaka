import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const silverpeakFjord = {
  activityIds: ["catch-pike", "catch-iskarr"],
  id: "frosthollow-silverpeak-fjord",
  name: "The Silverpeak Fjords",
  regionId: frosthollow.id,
} satisfies ActivitySiteDefinition;
