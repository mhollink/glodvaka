import type { NpcDefinition } from "@glodvaka/domain";
import { ironwoodGrove } from "../../../world/ironridge/sites/ironwood-grove";
import { svalaDialogue } from "./dialogue";

export const svala = {
  id: "svala",
  name: "Svala",
  title: "Timber Specialist",
  nodeId: ironwoodGrove.id,
  description:
    "An attentive woodworker interested in the unusual properties of local trees.",
  dialogue: svalaDialogue,
} satisfies NpcDefinition;
