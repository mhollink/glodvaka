import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const drownedBarrow = {
  id: "westshore-drowned-barrow",
  name: "Drowned Barrow",
  regionId: westshore.id,
  activityIds: ["fight-drowned-warrior", "fight-drowned-seer"],
} satisfies ActivitySiteDefinition;
