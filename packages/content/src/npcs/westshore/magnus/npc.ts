import type { NpcDefinition } from "@glodvaka/domain";
import { northport } from "../../../world/westshore/locations/northport";
import { magnusDialogue } from "./dialogue";

export const magnus = {
  id: "magnus",
  name: "Magnus",
  title: "Ship Captain",
  nodeId: northport.id,
  description:
    "A seasoned captain who has spent much of his life sailing the western waters.",
  dialogue: magnusDialogue,
} satisfies NpcDefinition;
