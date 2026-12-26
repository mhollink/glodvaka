import type { NpcDefinition } from "@glodvaka/domain";
import { drownedBarrow } from "../../../world/westshore/sites/drowned-barrow";
import { sigrunDialogue } from "./dialogue";

export const sigrun = {
  id: "sigrun",
  name: "Sigrun",
  title: "Shipwreck Survivor",
  nodeId: drownedBarrow.id,
  description:
    "A weathered sailor sheltering with the survivors near the Drowned Barrow.",
  dialogue: sigrunDialogue,
} satisfies NpcDefinition;
