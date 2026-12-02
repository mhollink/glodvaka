import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const forgottenForge = {
  id: "ironridge-forgotten-forge",
  name: "The Forgotten Forge",
  regionId: ironridge.id,
  activityIds: ["fight-grjotarr"],
} satisfies ActivitySiteDefinition;
