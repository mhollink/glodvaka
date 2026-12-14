import type { NpcDefinition } from "@glodvaka/domain";
import { hrafnfell } from "../../../world/frosthollow/locations/hrafnfell";
import { ormDialogue } from "./dialogue";

export const orm = {
  id: "orm",
  name: "Orm",
  title: "Fur Trader",
  nodeId: hrafnfell.id,
  description:
    "A fur merchant who values durable clothing over extravagant goods.",
  dialogue: ormDialogue,
} satisfies NpcDefinition;
