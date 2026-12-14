import type { NpcDefinition } from "@glodvaka/domain";
import { winterdeepMine } from "../../../world/frosthollow/sites/winterdeep-mine";
import { vagnDialogue } from "./dialogue";

export const vagn = {
  id: "vagn",
  name: "Vagn",
  title: "Miner",
  nodeId: winterdeepMine.id,
  description:
    "A veteran miner who is more comfortable underground than in the open snow.",
  dialogue: vagnDialogue,
} satisfies NpcDefinition;
