import type { NpcDefinition } from "@glodvaka/domain";
import { greenhollow } from "../../../world/goldvale/locations/greenhollow";
import { halvardDialogue } from "./dialogue";

export const halvard = {
  id: "halvard",
  name: "Halvard",
  title: "Timber Merchant",
  nodeId: greenhollow.id,
  description:
    "A trader who keeps track of the timber passing between Goldvale's settlements.",
  dialogue: halvardDialogue,
} satisfies NpcDefinition;
