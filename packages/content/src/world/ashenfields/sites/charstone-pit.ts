import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const charstonePit = {
  id: "ashenfields-coal-mine",
  name: "Charstone Pit",
  regionId: ashenfields.id,
  activityIds: ["mine-coal"],
} satisfies ActivitySiteDefinition;
