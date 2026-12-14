import type { NpcDefinition } from "@glodvaka/domain";
import { northport } from "../../../world/westshore/locations/northport";
import { solveigDialogue } from "./dialogue";

export const solveig = {
  id: "solveig",
  name: "Solveig",
  title: "Harbour Master",
  nodeId: northport.id,
  description:
    "An organised harbour master who keeps track of cargo, crews and the latest coastal news.",
  dialogue: solveigDialogue,
} satisfies NpcDefinition;
