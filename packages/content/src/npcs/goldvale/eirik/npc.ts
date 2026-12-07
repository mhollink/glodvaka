import type { NpcDefinition } from "@glodvaka/domain";
import { oakridge } from "../../../world/goldvale/locations/oakridge";
import { eirikDialogue } from "./dialogue";

export const eirik = {
  id: "eirik",
  name: "Eirik",
  title: "Toolmaker",
  nodeId: oakridge.id,
  description:
    "An inventive craftsman who combines metalwork and timber to make reliable tools for Goldvale’s workers.",
  dialogue: eirikDialogue,
} satisfies NpcDefinition;
