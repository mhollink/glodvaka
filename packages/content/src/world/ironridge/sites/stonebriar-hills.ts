import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const stonebriarHills = {
  activityIds: ["gather-blackbriar-berries"],
  id: "ironridge-stonebriar-hills",
  name: "Stonebriar Hills",
  regionId: ironridge.id,
} satisfies ActivitySiteDefinition;
