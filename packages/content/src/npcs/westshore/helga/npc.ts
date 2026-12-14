import type { NpcDefinition } from "@glodvaka/domain";
import { skjoldvik } from "../../../world/westshore/locations/skjoldvik";
import { helgaDialogue } from "./dialogue";

export const helga = {
  id: "helga",
  name: "Helga",
  title: "Tavern Keeper",
  nodeId: skjoldvik.id,
  description:
    "A sharp-witted host who hears more coastal gossip than anyone in the village.",
  dialogue: helgaDialogue,
} satisfies NpcDefinition;
