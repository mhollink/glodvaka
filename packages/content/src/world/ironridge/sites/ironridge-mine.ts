import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const ironridgeMine = {
  id: "ironridge-black-iron-site",
  activityIds: ["mine-iron", "mine-black-iron"],
  name: "Ironridge Mine",
  regionId: ironridge.id,
} satisfies ActivitySiteDefinition;
