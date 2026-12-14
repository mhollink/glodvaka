import type { NpcDefinition } from "@glodvaka/domain";
import { stonepineWoods } from "../../../world/ironridge/sites/stonepine-woods";
import { styrDialogue } from "./dialogue";

export const styr = {
  id: "styr",
  name: "Styr",
  title: "Lumberjack",
  nodeId: stonepineWoods.id,
  description:
    "A rugged lumberjack who prefers working among trees to crowded settlements.",
  dialogue: styrDialogue,
} satisfies NpcDefinition;
