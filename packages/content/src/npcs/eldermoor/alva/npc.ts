import type { NpcDefinition } from "@glodvaka/domain";
import { alvheim } from "../../../world/eldenmoor/locations/alvheim";
import { alvaDialogue } from "./dialogue";

export const alva = {
  id: "alva",
  name: "Alva",
  title: "Rune Scholar",
  nodeId: alvheim.id,
  description:
    "A methodical scholar comparing inscriptions recovered from distant regions.",
  dialogue: alvaDialogue,
} satisfies NpcDefinition;
