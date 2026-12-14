import type { NpcDefinition } from "@glodvaka/domain";
import { fiskeby } from "../../../world/westshore/locations/fiskeby";
import { roaldDialogue } from "./dialogue";

export const roald = {
  id: "roald",
  name: "Roald",
  title: "Fish Smoker",
  nodeId: fiskeby.id,
  description:
    "A quiet craftsman who preserves the village's catch over carefully tended fires.",
  dialogue: roaldDialogue,
} satisfies NpcDefinition;
