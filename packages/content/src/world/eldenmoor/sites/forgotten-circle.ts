import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const forgottenCircle = {
  id: "eldermoor-forgotten-circle",
  name: "Forgotten Circle",
  regionId: eldermoor.id,
  activityIds: ["fight-ancient-treant", "fight-rune-guardian"],
} satisfies ActivitySiteDefinition;
