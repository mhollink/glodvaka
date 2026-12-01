import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const ironwoodGrove = {
  activityIds: ["chop-ironwood"],
  id: "ironridge-ironwood-grove",
  name: "Ironwood Grove",
  regionId: ironridge.id,
} satisfies ActivitySiteDefinition;
