import type { NpcDefinition } from "@glodvaka/domain";
import { elderwild } from "../../../world/eldenmoor/sites/elderwild";
import { sorenDialogue } from "./dialogue";

export const soren = {
  id: "soren",
  name: "Soren",
  title: "Hermit",
  nodeId: elderwild.id,
  description:
    "A solitary inhabitant whose quiet manner conceals an unusual knowledge of the woodland's past.",
  dialogue: sorenDialogue,
} satisfies NpcDefinition;
