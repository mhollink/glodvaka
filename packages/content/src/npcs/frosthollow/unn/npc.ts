import type { NpcDefinition } from "@glodvaka/domain";
import { silverpeakFjord } from "../../../world/frosthollow/sites/silverpeak-fjord";
import { unnDialogue } from "./dialogue";

export const unn = {
  id: "unn",
  name: "Unn",
  title: "Ice Fisher",
  nodeId: silverpeakFjord.id,
  description:
    "A patient fisher accustomed to the cold waters of the northern fjord.",
  dialogue: unnDialogue,
} satisfies NpcDefinition;
