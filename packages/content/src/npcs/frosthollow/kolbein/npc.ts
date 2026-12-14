import type { NpcDefinition } from "@glodvaka/domain";
import { skeldvik } from "../../../world/frosthollow/locations/skeldvik";
import { kolbeinDialogue } from "./dialogue";

export const kolbein = {
  id: "kolbein",
  name: "Kolbein",
  title: "Provision Merchant",
  nodeId: skeldvik.id,
  description:
    "A reliable merchant who supplies the settlements beyond the fjord.",
  dialogue: kolbeinDialogue,
} satisfies NpcDefinition;
