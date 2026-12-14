import type { NpcDefinition } from "@glodvaka/domain";
import { yggard } from "../../../world/eldenmoor/locations/yggard";
import { skaldorDialogue } from "./dialogue";

export const skaldor = {
  id: "skaldor",
  name: "Skaldor",
  title: "Storyteller",
  nodeId: yggard.id,
  description:
    "A wandering storyteller who collects differing versions of Eldermoor's oldest legends.",
  dialogue: skaldorDialogue,
} satisfies NpcDefinition;
