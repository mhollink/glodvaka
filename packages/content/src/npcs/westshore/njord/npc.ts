import type { NpcDefinition } from "@glodvaka/domain";
import { havngard } from "../../../world/westshore/locations/havngard";
import { njordDialogue } from "./dialogue";

export const njord = {
  id: "njord",
  name: "Njord",
  title: "Shrine Keeper",
  nodeId: havngard.id,
  description:
    "A modest attendant who tends the coastal shrine and remembers those lost at sea.",
  dialogue: njordDialogue,
} satisfies NpcDefinition;
