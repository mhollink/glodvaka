import type { NpcDefinition } from "@glodvaka/domain";
import { sunfieldFarm } from "../../../world/goldvale/sites/sunfield-farm";
import { gormDialogue } from "./dialogue";

export const gorm = {
  id: "gorm",
  name: "Gorm",
  title: "Farmer",
  nodeId: sunfieldFarm.id,
  description:
    "A practical farmer whose harvests help sustain the nearby settlements.",
  dialogue: gormDialogue,
} satisfies NpcDefinition;
