import type { NpcDefinition } from "@glodvaka/domain";
import { sunmead } from "../../../world/goldvale/locations/sunmead";
import { thyraDialogue } from "./dialogue";

export const thyra = {
  id: "thyra",
  name: "Thyra",
  title: "Storehouse Keeper",
  nodeId: sunmead.id,
  description: "A meticulous keeper of Sunmead's stores and provisions.",
  dialogue: thyraDialogue,
} satisfies NpcDefinition;
