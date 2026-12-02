import type { ActivitySiteDefinition } from "@glodvaka/domain";
import { ashenfields } from "../region";

export const cinderWastes = {
  id: "ashenfields-cinder-wastes",
  name: "Cinder Wastes",
  regionId: ashenfields.id,
  activityIds: ["fight-ash-hound", "fight-cinder-elemental"],
} satisfies ActivitySiteDefinition;
