import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const duskgrove = {
  id: "eldermoor-duskgrove",
  name: "Duskgrove",
  regionId: eldermoor.id,
  activityIds: [
    "chop-yew",
    "chop-ironwood",
    "gather-morel",
    "gather-mooncap",
    "fight-corrupted-wolf",
    "fight-forest-wraith",
  ],
} satisfies ActivitySiteDefinition;
