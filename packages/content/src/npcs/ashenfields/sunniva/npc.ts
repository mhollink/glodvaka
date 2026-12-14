import type { NpcDefinition } from "@glodvaka/domain";
import { cinderbloomHollow } from "../../../world/ashenfields/sites/cinderbloom-hollow";
import { sunnivaDialogue } from "./dialogue";

export const sunniva = {
  id: "sunniva",
  name: "Sunniva",
  title: "Fungal Researcher",
  nodeId: cinderbloomHollow.id,
  description:
    "A curious observer studying the fungi that thrive in the southern landscape.",
  dialogue: sunnivaDialogue,
} satisfies NpcDefinition;
