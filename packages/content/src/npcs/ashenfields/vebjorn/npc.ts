import type { NpcDefinition } from "@glodvaka/domain";
import { redfen } from "../../../world/ashenfields/locations/redfen";
import { vebjornDialogue } from "./dialogue";

export const vebjorn = {
  id: "vebjorn",
  name: "Vebjorn",
  title: "Expedition Leader",
  nodeId: redfen.id,
  description:
    "An experienced organiser who plans journeys into the scorched interior.",
  dialogue: vebjornDialogue,
} satisfies NpcDefinition;
