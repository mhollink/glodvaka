import type { NpcDefinition } from "@glodvaka/domain";
import { sindergard } from "../../../world/ironridge/locations/sindergard";
import { hakonDialogue } from "./dialogue";

export const hakon = {
  id: "hakon",
  name: "Hakon",
  title: "Metal Trader",
  nodeId: sindergard.id,
  description:
    "A well-connected merchant who supplies Ironridge's smiths and visiting craftsmen.",
  dialogue: hakonDialogue,
} satisfies NpcDefinition;
