import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const elderwild = {
  id: "eldermoor-elderwild",
  name: "The Elderwild",
  regionId: eldermoor.id,
  activityIds: ["chop-elderwood", "gather-huldras-crown"],
} satisfies ActivitySiteDefinition;
