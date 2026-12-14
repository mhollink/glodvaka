import type { NpcDefinition } from "@glodvaka/domain";
import { oskadal } from "../../../world/ashenfields/locations/oskadal";
import { gerdDialogue } from "./dialogue";

export const gerd = {
  id: "gerd",
  name: "Gerd",
  title: "Relic Collector",
  nodeId: oskadal.id,
  description:
    "A curious collector drawn to objects recovered from Ashenfields' ruined places.",
  dialogue: gerdDialogue,
} satisfies NpcDefinition;
