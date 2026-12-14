import type { NpcDefinition } from "@glodvaka/domain";
import { svartholt } from "../../../world/ashenfields/locations/svartholt";
import { vigdisDialogue } from "./dialogue";

export const vigdis = {
  id: "vigdis",
  name: "Vigdis",
  title: "Ash Priestess",
  nodeId: svartholt.id,
  description:
    "A solemn keeper of traditions associated with fire, remembrance and renewal.",
  dialogue: vigdisDialogue,
} satisfies NpcDefinition;
