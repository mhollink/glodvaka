import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const brokenPickMine = {
  id: "ironridge-broken-pick-mine",
  name: "Broken Pick Mine",
  regionId: ironridge.id,
  activityIds: ["fight-rogue-miner", "fight-mountain-bandit"],
} satisfies ActivitySiteDefinition;
