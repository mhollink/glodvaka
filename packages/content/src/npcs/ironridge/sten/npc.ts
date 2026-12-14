import type { NpcDefinition } from "@glodvaka/domain";
import { stonehelm } from "../../../world/ironridge/locations/stonehelm";
import { stenDialogue } from "./dialogue";

export const sten = {
  id: "sten",
  name: "Sten",
  title: "Master Miner",
  nodeId: stonehelm.id,
  description:
    "A respected miner who teaches younger workers to recognise promising rock.",
  dialogue: stenDialogue,
} satisfies NpcDefinition;
