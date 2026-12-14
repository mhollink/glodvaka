import type { NpcDefinition } from "@glodvaka/domain";
import { brokenPickMine } from "../../../world/ironridge/sites/broken-pick-mine";
import { njalDialogue } from "./dialogue";

export const njal = {
  id: "njal",
  name: "Njal",
  title: "Injured Miner",
  nodeId: brokenPickMine.id,
  description:
    "A miner recovering from an accident near the abandoned workings.",
  dialogue: njalDialogue,
} satisfies NpcDefinition;
