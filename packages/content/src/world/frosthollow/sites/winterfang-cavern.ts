import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const winterfangCavern = {
  id: "frosthollow-winterfang-cavern",
  name: "Winterfang Cavern",
  regionId: frosthollow.id,
  activityIds: ["fight-ice-troll", "fight-frost-wraith"],
} satisfies ActivitySiteDefinition;
