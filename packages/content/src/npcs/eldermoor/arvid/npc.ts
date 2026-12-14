import type { NpcDefinition } from "@glodvaka/domain";
import { myrheim } from "../../../world/eldenmoor/locations/myrheim";
import { arvidDialogue } from "./dialogue";

export const arvid = {
  id: "arvid",
  name: "Arvid",
  title: "Master Woodworker",
  nodeId: myrheim.id,
  description:
    "An accomplished woodworker who regards careful harvesting as part of his craft.",
  dialogue: arvidDialogue,
} satisfies NpcDefinition;
