import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const mosswater = {
  activityIds: ["catch-bream", "catch-trout", "catch-salmon"],
  id: "eldermoor-mosswater",
  name: "The Mosswater",
  regionId: eldermoor.id,
} satisfies ActivitySiteDefinition;
