import type { NpcDefinition } from "@glodvaka/domain";
import { svartholt } from "../../../world/ashenfields/locations/svartholt";
import { hrolfDialogue } from "./dialogue";

export const hrolf = {
  id: "hrolf",
  name: "Hrolf",
  title: "Shrine Guardian",
  nodeId: svartholt.id,
  description:
    "A quiet guardian who protects the sanctuary and those who come to remember.",
  dialogue: hrolfDialogue,
} satisfies NpcDefinition;
