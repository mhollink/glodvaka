import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const winterdeepMine = {
  id: "frosthollow-frostsilver-mine",
  name: "Winterdeep Mine",
  regionId: frosthollow.id,
  activityIds: ["mine-frostsilver"],
} satisfies ActivitySiteDefinition;
