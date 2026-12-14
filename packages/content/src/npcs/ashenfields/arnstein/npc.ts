import type { NpcDefinition } from "@glodvaka/domain";
import { oskadal } from "../../../world/ashenfields/locations/oskadal";
import { arnsteinDialogue } from "./dialogue";

export const arnstein = {
  id: "arnstein",
  name: "Arnstein",
  title: "Quartermaster",
  nodeId: oskadal.id,
  description:
    "A disciplined keeper of stores who supports journeys into the southern interior.",
  dialogue: arnsteinDialogue,
} satisfies NpcDefinition;
