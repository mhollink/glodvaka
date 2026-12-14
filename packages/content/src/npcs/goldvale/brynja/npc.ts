import type { NpcDefinition } from "@glodvaka/domain";
import { oakridge } from "../../../world/goldvale/locations/oakridge";
import { brynjaDialogue } from "./dialogue";

export const brynja = {
  id: "brynja",
  name: "Brynja",
  title: "Artisan",
  nodeId: oakridge.id,
  description:
    "A patient craftswoman who makes useful objects from wood and metal.",
  dialogue: brynjaDialogue,
} satisfies NpcDefinition;
