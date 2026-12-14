import type { NpcDefinition } from "@glodvaka/domain";
import { vintergard } from "../../../world/frosthollow/locations/vintergard";
import { halgrimDialogue } from "./dialogue";

export const halgrim = {
  id: "halgrim",
  name: "Halgrim",
  title: "Frostsmith",
  nodeId: vintergard.id,
  description:
    "A patient smith accustomed to working metal in the bitter northern cold.",
  dialogue: halgrimDialogue,
} satisfies NpcDefinition;
