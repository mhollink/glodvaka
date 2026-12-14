import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { haldorDialogue } from "./dialogue";

export const haldor = {
  id: "haldor",
  name: "Haldor",
  title: "Travelling Provisioner",
  nodeId: eldenvik.id,
  description:
    "A well-travelled merchant who knows how to pack for a long journey.",
  dialogue: haldorDialogue,
} satisfies NpcDefinition;
