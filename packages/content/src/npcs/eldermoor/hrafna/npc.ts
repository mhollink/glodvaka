import type { NpcDefinition } from "@glodvaka/domain";
import { duskgrove } from "../../../world/eldenmoor/sites/duskgrove";
import { hrafnaDialogue } from "./dialogue";

export const hrafna = {
  id: "hrafna",
  name: "Hrafna",
  title: "Forest Scout",
  nodeId: duskgrove.id,
  description:
    "A quiet scout who watches the darker woodland trails for signs of danger.",
  dialogue: hrafnaDialogue,
} satisfies NpcDefinition;
