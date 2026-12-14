import type { NpcDefinition } from "@glodvaka/domain";
import { sindergard } from "../../../world/ironridge/locations/sindergard";
import { gunnarDialogue } from "./dialogue";

export const gunnar = {
  id: "gunnar",
  name: "Gunnar",
  title: "Master Blacksmith",
  nodeId: sindergard.id,
  description:
    "A master smith with a reputation for exacting standards and durable equipment.",
  dialogue: gunnarDialogue,
} satisfies NpcDefinition;
