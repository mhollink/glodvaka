import type { NpcDefinition } from "@glodvaka/domain";
import { oakridgeWoods } from "../../../world/goldvale/sites/oakridge-woods";
import { eddaDialogue } from "./dialogue";

export const edda = {
  id: "edda",
  name: "Edda",
  title: "Woodcutter",
  nodeId: oakridgeWoods.id,
  description:
    "A hardworking woodcutter who supplies Oakridge's artisans with timber.",
  dialogue: eddaDialogue,
} satisfies NpcDefinition;
