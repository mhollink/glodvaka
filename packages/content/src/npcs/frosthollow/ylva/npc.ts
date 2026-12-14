import type { NpcDefinition } from "@glodvaka/domain";
import { vintergard } from "../../../world/frosthollow/locations/vintergard";
import { ylvaDialogue } from "./dialogue";

export const ylva = {
  id: "ylva",
  name: "Ylva",
  title: "Hearthkeeper",
  nodeId: vintergard.id,
  description:
    "A compassionate keeper of the fire where weary northern travellers gather.",
  dialogue: ylvaDialogue,
} satisfies NpcDefinition;
