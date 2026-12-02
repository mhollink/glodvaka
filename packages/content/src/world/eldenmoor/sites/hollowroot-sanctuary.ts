import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { eldermoor } from "../region";

export const hollowrootSanctuary = {
  id: "eldermoor-hollowroot-sanctuary",
  name: "Hollowroot Sanctuary",
  regionId: eldermoor.id,
  activityIds: ["fight-huldra", "fight-thorn-guardian"],
} satisfies ActivitySiteDefinition;
