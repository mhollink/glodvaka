import type { NpcDefinition } from "@glodvaka/domain";
import { sundby } from "../../../world/westshore/locations/sundby";
import { jorunnDialogue } from "./dialogue";

export const jorunn = {
  id: "jorunn",
  name: "Jorunn",
  title: "Brewer's Apprentice",
  nodeId: sundby.id,
  description:
    "A curious apprentice who keeps notes on every batch and every unexpected result.",
  dialogue: jorunnDialogue,
} satisfies NpcDefinition;
