import type { NpcDefinition } from "@glodvaka/domain";
import { hrafnfell } from "../../../world/frosthollow/locations/hrafnfell";
import { beraDialogue } from "./dialogue";

export const bera = {
  id: "bera",
  name: "Bera",
  title: "Tanner",
  nodeId: hrafnfell.id,
  description:
    "A skilled tanner who understands the different qualities of northern hides.",
  dialogue: beraDialogue,
} satisfies NpcDefinition;
