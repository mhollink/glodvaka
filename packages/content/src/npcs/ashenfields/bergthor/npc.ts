import type { NpcDefinition } from "@glodvaka/domain";
import { charstonePit } from "../../../world/ashenfields/sites/charstone-pit";
import { bergthorDialogue } from "./dialogue";

export const bergthor = {
  id: "bergthor",
  name: "Bergthor",
  title: "Coal Miner",
  nodeId: charstonePit.id,
  description: "A hardy miner who supplies the southern forges with coal.",
  dialogue: bergthorDialogue,
} satisfies NpcDefinition;
