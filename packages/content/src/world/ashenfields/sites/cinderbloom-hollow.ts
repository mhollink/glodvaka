import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const cinderbloomHollow = {
  id: "ashenfields-cinderbloom-hollow",
  name: "Cinderbloom Hollow",
  regionId: ashenfields.id,
  activityIds: ["gather-ashcap"],
} satisfies ActivitySiteDefinition;
