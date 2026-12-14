import type { NpcDefinition } from "@glodvaka/domain";
import { sindergard } from "../../../world/ironridge/locations/sindergard";
import { ragnaDialogue } from "./dialogue";

export const ragna = {
  id: "ragna",
  name: "Ragna",
  title: "Armourer",
  nodeId: sindergard.id,
  description: "A skilled armourer who values sound protection above ornament.",
  dialogue: ragnaDialogue,
} satisfies NpcDefinition;
