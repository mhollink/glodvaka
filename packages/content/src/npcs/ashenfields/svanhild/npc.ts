import type { NpcDefinition } from "@glodvaka/domain";
import { redfen } from "../../../world/ashenfields/locations/redfen";
import { svanhildDialogue } from "./dialogue";

export const svanhild = {
  id: "svanhild",
  name: "Svanhild",
  title: "Settlement Elder",
  nodeId: redfen.id,
  description:
    "A steadfast elder who preserves the memories of Ashenfields' early settlers.",
  dialogue: svanhildDialogue,
} satisfies NpcDefinition;
