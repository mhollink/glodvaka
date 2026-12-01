import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const blackstoneColliery = {
  id: "ironridge-coal-mine",
  activityIds: ["mine-coal"],
  name: "Blackstone Colliery",
  regionId: ironridge.id,
} satisfies ActivitySiteDefinition;
