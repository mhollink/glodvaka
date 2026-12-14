import type { NpcDefinition } from "@glodvaka/domain";
import { copperMine } from "../../../world/goldvale/sites/copper-mine";
import { kjellDialogue } from "./dialogue";

export const kjell = {
  id: "kjell",
  name: "Kjell",
  title: "Prospector",
  nodeId: copperMine.id,
  description:
    "A weathered prospector who takes pride in finding promising seams.",
  dialogue: kjellDialogue,
} satisfies NpcDefinition;
