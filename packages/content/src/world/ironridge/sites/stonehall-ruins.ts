import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const stonehallRuins = {
  id: "ironridge-stonehall-ruins",
  name: "Stonehall Ruins",
  regionId: ironridge.id,
  activityIds: ["fight-cave-troll", "fight-stone-golem"],
} satisfies ActivitySiteDefinition;
