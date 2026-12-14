import type { NpcDefinition } from "@glodvaka/domain";
import { windveilGrove } from "../../../world/westshore/sites/windveil-grove";
import { fenjaDialogue } from "./dialogue";

export const fenja = {
  id: "fenja",
  name: "Fenja",
  title: "Timber Gatherer",
  nodeId: windveilGrove.id,
  description:
    "A hardy timber gatherer accustomed to the winds along the coast.",
  dialogue: fenjaDialogue,
} satisfies NpcDefinition;
