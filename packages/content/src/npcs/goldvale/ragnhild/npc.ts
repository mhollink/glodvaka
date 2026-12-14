import type { NpcDefinition } from "@glodvaka/domain";
import { riverbend } from "../../../world/goldvale/locations/riverbend";
import { ragnhildDialogue } from "./dialogue";

export const ragnhild = {
  id: "ragnhild",
  name: "Ragnhild",
  title: "Smith's Apprentice",
  nodeId: riverbend.id,
  description:
    "An eager apprentice learning to judge metal by its colour and sound.",
  dialogue: ragnhildDialogue,
} satisfies NpcDefinition;
