import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const stillwater = {
  activityIds: ["catch-bream", "catch-trout", "catch-pike"],
  id: "eldermoor-stillwater",
  name: "Stillwater Mere",
  regionId: eldermoor.id,
} satisfies ActivitySiteDefinition;
