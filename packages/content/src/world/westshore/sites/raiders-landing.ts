import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const raidersLanding = {
  id: "westshore-raiders-landing",
  name: "Raider's Landing",
  regionId: westshore.id,
  activityIds: [
    "fight-coastal-raider",
    "fight-raider-archer",
    "fight-raider-captain",
  ],
} satisfies ActivitySiteDefinition;
