import type { NpcDefinition } from "@glodvaka/domain";
import { skarnfell } from "../../../world/frosthollow/locations/skarnfell";
import { sigurdDialogue } from "./dialogue";

export const sigurd = {
  id: "sigurd",
  name: "Sigurd",
  title: "Mountain Guide",
  nodeId: skarnfell.id,
  description:
    "A cautious guide familiar with the paths and hazards of the northern mountains.",
  dialogue: sigurdDialogue,
} satisfies NpcDefinition;
