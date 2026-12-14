import type { NpcDefinition } from "@glodvaka/domain";
import { sunmead } from "../../../world/goldvale/locations/sunmead";
import { bodilDialogue } from "./dialogue";

export const bodil = {
  id: "bodil",
  name: "Bodil",
  title: "Miller",
  nodeId: sunmead.id,
  description:
    "A diligent miller who provides flour for the hearths of Goldvale.",
  dialogue: bodilDialogue,
} satisfies NpcDefinition;
