import type { NpcDefinition } from "@glodvaka/domain";
import { muspelgard } from "../../../world/ashenfields/locations/muspelgard";
import { rannveigDialogue } from "./dialogue";

export const rannveig = {
  id: "rannveig",
  name: "Rannveig",
  title: "Rune Engraver",
  nodeId: muspelgard.id,
  description:
    "A meticulous engraver studying marks on ancient metalwork and stone.",
  dialogue: rannveigDialogue,
} satisfies NpcDefinition;
