import type { NpcDefinition } from "@glodvaka/domain";
import { blackstoneColliery } from "../../../world/ironridge/sites/blackstone-colliery";
import { eilifDialogue } from "./dialogue";

export const eilif = {
  id: "eilif",
  name: "Eilif",
  title: "Coal Miner",
  nodeId: blackstoneColliery.id,
  description:
    "A coal-stained miner whose dry humour makes the long shifts easier.",
  dialogue: eilifDialogue,
} satisfies NpcDefinition;
