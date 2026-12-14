import type { NpcDefinition } from "@glodvaka/domain";
import { havngard } from "../../../world/westshore/locations/havngard";
import { runaDialogue } from "./dialogue";

export const runa = {
  id: "runa",
  name: "Runa",
  title: "Keeper of the Tides",
  nodeId: havngard.id,
  description:
    "A patient listener who gathers coastal legends from returning sailors.",
  dialogue: runaDialogue,
} satisfies NpcDefinition;
