import type { NpcDefinition } from "@glodvaka/domain";
import { greenhollow } from "../../../world/goldvale/locations/greenhollow";
import { sigridDialogue } from "./dialogue";

export const sigrid = {
  id: "sigrid",
  name: "Sigrid",
  title: "Woodworker",
  nodeId: greenhollow.id,
  description:
    "A practical craftswoman who knows Goldvale’s forests and the timber they provide.",
  dialogue: sigridDialogue,
} satisfies NpcDefinition;
