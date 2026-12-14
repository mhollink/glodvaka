import type { NpcDefinition } from "@glodvaka/domain";
import { grjotvik } from "../../../world/ironridge/locations/grjotvik";
import { geirDialogue } from "./dialogue";

export const geir = {
  id: "geir",
  name: "Geir",
  title: "Stone Merchant",
  nodeId: grjotvik.id,
  description:
    "A trader who knows the weight and quality of the stone passing through Grjotvik.",
  dialogue: geirDialogue,
} satisfies NpcDefinition;
