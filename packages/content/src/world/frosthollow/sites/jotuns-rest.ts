import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const jotunsRest = {
  id: "frosthollow-jotuns-rest",
  name: "Jötun's Rest",
  regionId: frosthollow.id,
  activityIds: ["fight-frost-jotunn", "fight-ancient-frost-jotunn"],
} satisfies ActivitySiteDefinition;
