import type { NpcDefinition } from "@glodvaka/domain";
import { eldenRiver } from "../../../world/goldvale/sites/elden-river";
import { leifDialogue } from "./dialogue";

export const leif = {
  id: "leif",
  name: "Leif",
  title: "Fisherman",
  nodeId: eldenRiver.id,
  description:
    "A quiet fisherman who measures the passing seasons by the river's catch.",
  dialogue: leifDialogue,
} satisfies NpcDefinition;
