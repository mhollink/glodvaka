import type { NpcDefinition } from "@glodvaka/domain";
import { yggard } from "../../../world/eldenmoor/locations/yggard";
import { idunDialogue } from "./dialogue";

export const idun = {
  id: "idun",
  name: "Idun",
  title: "Keeper of the Old Ways",
  nodeId: yggard.id,
  description:
    "A guardian of oral traditions and the customs associated with Eldermoor's ancient places.",
  dialogue: idunDialogue,
} satisfies NpcDefinition;
