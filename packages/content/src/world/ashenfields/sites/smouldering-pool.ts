import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const smoulderingPool = {
  activityIds: ["catch-eldorm"],
  id: "ashenfields-smouldering-pool",
  name: "The Smouldering Pools",
  regionId: ashenfields.id,
} satisfies ActivitySiteDefinition;
