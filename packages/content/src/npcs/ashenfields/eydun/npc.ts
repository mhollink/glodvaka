import type { NpcDefinition } from "@glodvaka/domain";
import { redfen } from "../../../world/ashenfields/locations/redfen";
import { eydunDialogue } from "./dialogue";

export const eydun = {
  id: "eydun",
  name: "Eydun",
  title: "Provision Merchant",
  nodeId: redfen.id,
  description:
    "A resourceful trader who keeps essential goods moving through Ashenfields.",
  dialogue: eydunDialogue,
} satisfies NpcDefinition;
