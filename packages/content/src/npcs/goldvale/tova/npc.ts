import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { tovaDialogue } from "./dialogue";

export const tova = {
  id: "tova",
  name: "Tova",
  title: "Bank Keeper",
  nodeId: eldenvik.id,
  description:
    "A careful custodian of the belongings entrusted to Eldenvik's bank.",
  dialogue: tovaDialogue,
} satisfies NpcDefinition;
