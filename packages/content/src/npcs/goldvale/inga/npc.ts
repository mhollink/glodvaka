import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { ingaDialogue } from "./dialogue";

export const inga = {
  id: "inga",
  name: "Inga",
  title: "Baker",
  nodeId: eldenvik.id,
  description:
    "A cheerful baker who helps Astrid feed travellers at the village hearth.",
  dialogue: ingaDialogue,
} satisfies NpcDefinition;
