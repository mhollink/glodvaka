import type { NpcDefinition } from "@glodvaka/domain";
import { skarnfell } from "../../../world/frosthollow/locations/skarnfell";
import { thoraDialogue } from "./dialogue";

export const thora = {
  id: "thora",
  name: "Thora",
  title: "Cook",
  nodeId: skarnfell.id,
  description:
    "A resourceful cook who makes the most of Frosthollow's limited provisions.",
  dialogue: thoraDialogue,
} satisfies NpcDefinition;
