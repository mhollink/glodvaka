import type { NpcDefinition } from "@glodvaka/domain";
import { smoulderingPool } from "../../../world/ashenfields/sites/smouldering-pool";
import { grimDialogue } from "./dialogue";

export const grim = {
  id: "grim",
  name: "Grim",
  title: "Ashland Fisherman",
  nodeId: smoulderingPool.id,
  description:
    "An unconventional fisherman who studies the strange life of the heated waters.",
  dialogue: grimDialogue,
} satisfies NpcDefinition;
