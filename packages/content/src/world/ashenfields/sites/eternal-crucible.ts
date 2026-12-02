import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const eternalCrucible = {
  id: "ashenfields-eternal-crucible",
  name: "The Eternal Crucible",
  regionId: ashenfields.id,
  activityIds: ["fight-varkadr"],
} satisfies ActivitySiteDefinition;
