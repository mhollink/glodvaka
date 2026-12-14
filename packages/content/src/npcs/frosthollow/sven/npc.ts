import type { NpcDefinition } from "@glodvaka/domain";
import { rimewoodForest } from "../../../world/frosthollow/sites/rimewood-forest";
import { svenDialogue } from "./dialogue";

export const sven = {
  id: "sven",
  name: "Sven",
  title: "Fur Trapper",
  nodeId: rimewoodForest.id,
  description:
    "A solitary trapper who knows the tracks and habits of northern animals.",
  dialogue: svenDialogue,
} satisfies NpcDefinition;
