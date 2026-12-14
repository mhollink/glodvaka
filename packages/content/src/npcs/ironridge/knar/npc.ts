import type { NpcDefinition } from "@glodvaka/domain";
import { stonehelm } from "../../../world/ironridge/locations/stonehelm";
import { knarDialogue } from "./dialogue";

export const knar = {
  id: "knar",
  name: "Knar",
  title: "Mining Quartermaster",
  nodeId: stonehelm.id,
  description:
    "A meticulous organiser who keeps mining parties supplied and accounted for.",
  dialogue: knarDialogue,
} satisfies NpcDefinition;
