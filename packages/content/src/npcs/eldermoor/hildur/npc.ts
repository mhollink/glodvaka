import type { NpcDefinition } from "@glodvaka/domain";
import { thornbridge } from "../../../world/eldenmoor/locations/thornbridge";
import { hildurDialogue } from "./dialogue";

export const hildur = {
  id: "hildur",
  name: "Hildur",
  title: "Woodland Merchant",
  nodeId: thornbridge.id,
  description:
    "A small-scale trader who connects the woodland communities with the wider world.",
  dialogue: hildurDialogue,
} satisfies NpcDefinition;
