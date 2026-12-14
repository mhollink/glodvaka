import type { NpcDefinition } from "@glodvaka/domain";
import { stillwater } from "../../../world/eldenmoor/sites/stillwater";
import { astaDialogue } from "./dialogue";

export const asta = {
  id: "asta",
  name: "Asta",
  title: "Fisherwoman",
  nodeId: stillwater.id,
  description:
    "A contemplative fisher who finds comfort in Eldermoor's quiet waters.",
  dialogue: astaDialogue,
} satisfies NpcDefinition;
