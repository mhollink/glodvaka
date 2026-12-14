import type { NpcDefinition } from "@glodvaka/domain";
import { ironridgeMine } from "../../../world/ironridge/sites/ironridge-mine";
import { bragiDialogue } from "./dialogue";

export const bragi = {
  id: "bragi",
  name: "Bragi",
  title: "Mine Foreman",
  nodeId: ironridgeMine.id,
  description:
    "A firm but fair foreman who expects miners to respect the mountain.",
  dialogue: bragiDialogue,
} satisfies NpcDefinition;
