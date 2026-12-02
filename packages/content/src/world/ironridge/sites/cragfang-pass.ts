import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ironridge } from "../region";

export const cragfangPass = {
  id: "ironridge-cragfang-pass",
  name: "Cragfang Pass",
  regionId: ironridge.id,
  activityIds: ["fight-mountain-wolf", "fight-mountain-bear"],
} satisfies ActivitySiteDefinition;
