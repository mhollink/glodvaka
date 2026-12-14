import type { NpcDefinition } from "@glodvaka/domain";
import { northport } from "../../../world/westshore/locations/northport";
import { ingridDialogue } from "./dialogue";

export const ingrid = {
  id: "ingrid",
  name: "Ingrid",
  title: "Innkeeper",
  nodeId: northport.id,
  description:
    "A welcoming innkeeper accustomed to the company of sailors and wandering merchants.",
  dialogue: ingridDialogue,
} satisfies NpcDefinition;
