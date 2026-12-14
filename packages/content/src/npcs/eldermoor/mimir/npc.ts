import type { NpcDefinition } from "@glodvaka/domain";
import { moonveilQuarry } from "../../../world/eldenmoor/sites/moonveil-quarry";
import { mimirDialogue } from "./dialogue";

export const mimir = {
  id: "mimir",
  name: "Mimir",
  title: "Gem Prospector",
  nodeId: moonveilQuarry.id,
  description:
    "A patient prospector interested in the unusual stones of Eldermoor.",
  dialogue: mimirDialogue,
} satisfies NpcDefinition;
