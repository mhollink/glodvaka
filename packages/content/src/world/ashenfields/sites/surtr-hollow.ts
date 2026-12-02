import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const surtrHollow = {
  id: "ashenfields-surtr-hollow",
  name: "Surtr's Hollow",
  regionId: ashenfields.id,
  activityIds: [
    "mine-embersteel",
    "fight-fire-jotunn",
    "fight-infernal-guardian",
  ],
} satisfies ActivitySiteDefinition;
