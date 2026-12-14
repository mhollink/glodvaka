import type { NpcDefinition } from "@glodvaka/domain";
import { skeldvik } from "../../../world/frosthollow/locations/skeldvik";
import { gudrunDialogue } from "./dialogue";

export const gudrun = {
  id: "gudrun",
  name: "Gudrun",
  title: "Fish Smoker",
  nodeId: skeldvik.id,
  description:
    "An expert in preserving the northern catch for journeys inland.",
  dialogue: gudrunDialogue,
} satisfies NpcDefinition;
