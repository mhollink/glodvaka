import type { NpcDefinition } from "@glodvaka/domain";
import { greenhollow } from "../../../world/goldvale/locations/greenhollow";
import { renfriDialogue } from "./dialogue";

export const renfri = {
  id: "renfri",
  name: "Renfri",
  title: "Herbalist",
  nodeId: greenhollow.id,
  description:
    "A patient herbalist who records the plants and ailments of Goldvale's woodlands.",
  dialogue: renfriDialogue,
} satisfies NpcDefinition;
