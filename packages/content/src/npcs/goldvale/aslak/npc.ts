import type { NpcDefinition } from "@glodvaka/domain";
import { sunmead } from "../../../world/goldvale/locations/sunmead";
import { aslakDialogue } from "./dialogue";

export const aslak = {
  id: "aslak",
  name: "Aslak",
  title: "Grain Merchant",
  nodeId: sunmead.id,
  description:
    "A merchant who keeps a watchful eye on the fortunes of local farmers.",
  dialogue: aslakDialogue,
} satisfies NpcDefinition;
