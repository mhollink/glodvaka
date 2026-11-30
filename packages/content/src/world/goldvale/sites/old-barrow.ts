import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { goldvale } from "../region";

export const oldBarrow = {
  id: "goldvale-old-barrow",
  name: "The Old Barrow",
  regionId: goldvale.id,
  activityIds: ["fight-skeleton", "fight-zombie", "fight-draugar"],
} satisfies ActivitySiteDefinition;
