import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { bjarneDialogue } from "./dialogue";

export const bjarne = {
  id: "bjarne",
  name: "Bjarne",
  title: "Retired Warrior",
  nodeId: eldenvik.id,
  description:
    "An aging warrior whose accounts of past adventures grow more elaborate with every telling.",
  dialogue: bjarneDialogue,
} satisfies NpcDefinition;
