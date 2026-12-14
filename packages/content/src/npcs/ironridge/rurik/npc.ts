import type { NpcDefinition } from "@glodvaka/domain";
import { stonehelm } from "../../../world/ironridge/locations/stonehelm";
import { rurikDialogue } from "./dialogue";

export const rurik = {
  id: "rurik",
  name: "Rurik",
  title: "Historian",
  nodeId: stonehelm.id,
  description:
    "A scholar investigating the ancient ruins scattered through Ironridge.",
  dialogue: rurikDialogue,
} satisfies NpcDefinition;
