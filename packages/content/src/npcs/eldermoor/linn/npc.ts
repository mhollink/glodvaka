import type { NpcDefinition } from "@glodvaka/domain";
import { mossveilWoods } from "../../../world/eldenmoor/sites/mossveil-woods";
import { linnDialogue } from "./dialogue";

export const linn = {
  id: "linn",
  name: "Linn",
  title: "Mushroom Gatherer",
  nodeId: mossveilWoods.id,
  description:
    "A careful gatherer who recognises fungi by their habitat as well as their appearance.",
  dialogue: linnDialogue,
} satisfies NpcDefinition;
