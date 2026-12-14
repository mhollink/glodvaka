import type { NpcDefinition } from "@glodvaka/domain";
import { muspelgard } from "../../../world/ashenfields/locations/muspelgard";
import { ivarDialogue } from "./dialogue";

export const ivar = {
  id: "ivar",
  name: "Ivar",
  title: "Master Flamesmith",
  nodeId: muspelgard.id,
  description:
    "A renowned smith who works with the unusual metals of Ashenfields.",
  dialogue: ivarDialogue,
} satisfies NpcDefinition;
