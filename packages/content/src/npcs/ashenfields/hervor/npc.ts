import type { NpcDefinition } from "@glodvaka/domain";
import { reykdal } from "../../../world/ashenfields/locations/reykdal";
import { hervorDialogue } from "./dialogue";

export const hervor = {
  id: "hervor",
  name: "Hervor",
  title: "Ashland Forager",
  nodeId: reykdal.id,
  description:
    "A resilient gatherer who searches for life among the ash and stone.",
  dialogue: hervorDialogue,
} satisfies NpcDefinition;
