import type { NpcDefinition } from "@glodvaka/domain";
import { riverbend } from "../../../world/goldvale/locations/riverbend";
import { torstenDialogue } from "./dialogue";

export const torsten = {
  id: "torsten",
  name: "Torsten",
  title: "Blacksmith",
  nodeId: riverbend.id,
  description:
    "A demanding blacksmith whose forge supplies the settlements of Goldvale with practical metalwork.",
  dialogue: torstenDialogue,
} satisfies NpcDefinition;
