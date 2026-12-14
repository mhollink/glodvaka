import type { NpcDefinition } from "@glodvaka/domain";
import { ravnvik } from "../../../world/westshore/locations/ravnvik";
import { arnulfDialogue } from "./dialogue";

export const arnulf = {
  id: "arnulf",
  name: "Arnulf",
  title: "Merchant",
  nodeId: ravnvik.id,
  description:
    "An enterprising merchant with connections to traders across the six regions.",
  dialogue: arnulfDialogue,
} satisfies NpcDefinition;
