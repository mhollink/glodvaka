import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { frosthollow } from "../region";

export const frozenThrone = {
  id: "frosthollow-frozen-throne",
  name: "The Frozen Throne",
  regionId: frosthollow.id,
  activityIds: ["fight-hrimnir"],
} satisfies ActivitySiteDefinition;
