import type { NpcDefinition } from "@glodvaka/domain";
import { silverstream } from "../../../world/westshore/sites/silverstream";
import { frodeDialogue } from "./dialogue";

export const frode = {
  id: "frode",
  name: "Frode",
  title: "River Fisherman",
  nodeId: silverstream.id,
  description:
    "A good-natured fisherman who prefers the calmer waters of the river.",
  dialogue: frodeDialogue,
} satisfies NpcDefinition;
