import type { NpcDefinition } from "@glodvaka/domain";
import { silverpeakMine } from "../../../world/frosthollow/sites/silverpeak-mine";
import { arneDialogue } from "./dialogue";

export const arne = {
  id: "arne",
  name: "Arne",
  title: "Silver Prospector",
  nodeId: silverpeakMine.id,
  description:
    "A meticulous prospector fascinated by Frosthollow's valuable mineral seams.",
  dialogue: arneDialogue,
} satisfies NpcDefinition;
