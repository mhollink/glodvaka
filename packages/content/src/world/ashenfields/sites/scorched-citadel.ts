import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const scorchedCitadel = {
  id: "ashenfields-scorched-citadel",
  name: "Scorched Citadel",
  regionId: ashenfields.id,
  activityIds: [
    "fight-ashen-warrior",
    "fight-ashen-marksman",
    "fight-ashen-warlord",
  ],
} satisfies ActivitySiteDefinition;
