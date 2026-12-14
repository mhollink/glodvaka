import type { NpcDefinition } from "@glodvaka/domain";
import { whitebarkWoods } from "../../../world/westshore/sites/whitebark-woods";
import { eskilDialogue } from "./dialogue";

export const eskil = {
  id: "eskil",
  name: "Eskil",
  title: "Shipwright",
  nodeId: whitebarkWoods.id,
  description:
    "A meticulous shipwright who personally selects promising timber.",
  dialogue: eskilDialogue,
} satisfies NpcDefinition;
