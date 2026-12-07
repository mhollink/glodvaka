import type { NpcDefinition } from "@glodvaka/domain";
import { oakridge } from "../../../world/goldvale/locations/oakridge";
import { vidarDialogue } from "./dialogue";

export const vidar = {
  id: "vidar",
  name: "Vidar",
  title: "Wandering Scholar",
  nodeId: oakridge.id,
  description:
    "A quiet scholar piecing together Goldvale’s forgotten history through ancient markings and local stories.",
  dialogue: vidarDialogue,
} satisfies NpcDefinition;
