import type { NpcDefinition } from "@glodvaka/domain";
import { oakridge } from "../../../world/goldvale/locations/oakridge";
import { eirikrDialogue } from "./dialogue";

export const eirikr = {
  id: "eirikr",
  name: "Eirikr",
  title: "Toolmaker",
  nodeId: oakridge.id,
  description:
    "An inventive craftsman who combines metalwork and timber to make reliable tools for Goldvale’s workers.",
  dialogue: eirikrDialogue,
} satisfies NpcDefinition;
