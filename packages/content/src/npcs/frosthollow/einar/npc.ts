import type { NpcDefinition } from "@glodvaka/domain";
import { stormvale } from "../../../world/frosthollow/locations/stormvale";
import { einarDialogue } from "./dialogue";

export const einar = {
  id: "einar",
  name: "Einar",
  title: "Quartermaster",
  nodeId: stormvale.id,
  description:
    "A steady quartermaster who keeps travellers and watchmen supplied.",
  dialogue: einarDialogue,
} satisfies NpcDefinition;
