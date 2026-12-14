import type { NpcDefinition } from "@glodvaka/domain";
import { reykdal } from "../../../world/ashenfields/locations/reykdal";
import { signyDialogue } from "./dialogue";

export const signy = {
  id: "signy",
  name: "Signy",
  title: "Hearthkeeper",
  nodeId: reykdal.id,
  description:
    "A practical host who provides a place to recover from the demanding southern roads.",
  dialogue: signyDialogue,
} satisfies NpcDefinition;
