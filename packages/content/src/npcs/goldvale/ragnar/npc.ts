import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { ragnarDialogue } from "./dialogue";

export const ragnar = {
  id: "ragnar",
  name: "Ragnar",
  title: "Captain of the Watch",
  nodeId: eldenvik.id,
  description:
    "The watch captain responsible for keeping Eldenvik and the surrounding roads safe.",
  dialogue: ragnarDialogue,
} satisfies NpcDefinition;
