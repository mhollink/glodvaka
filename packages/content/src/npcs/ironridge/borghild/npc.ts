import type { NpcDefinition } from "@glodvaka/domain";
import { grjotvik } from "../../../world/ironridge/locations/grjotvik";
import { borghildDialogue } from "./dialogue";

export const borghild = {
  id: "borghild",
  name: "Borghild",
  title: "Charcoal Burner",
  nodeId: grjotvik.id,
  description:
    "A careful worker who understands how timber changes under controlled heat.",
  dialogue: borghildDialogue,
} satisfies NpcDefinition;
