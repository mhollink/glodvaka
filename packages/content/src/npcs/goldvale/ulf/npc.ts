import type { NpcDefinition } from "@glodvaka/domain";
import { riverbendQuarry } from "../../../world/goldvale/sites/riverbend-quarry";
import { ulfDialogue } from "./dialogue";

export const ulf = {
  id: "ulf",
  name: "Ulf",
  title: "Stonecutter",
  nodeId: riverbendQuarry.id,
  description:
    "A taciturn worker who can recognise good building stone at a glance.",
  dialogue: ulfDialogue,
} satisfies NpcDefinition;
