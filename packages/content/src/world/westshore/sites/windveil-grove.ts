import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { westshore } from "../region";

export const windveilGrove = {
  activityIds: ["chop-yew"],
  id: "westshore-windveil-grove",
  name: "Windveil Grove",
  regionId: westshore.id,
} satisfies ActivitySiteDefinition;
