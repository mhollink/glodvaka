import type { NpcDefinition } from "@glodvaka/domain";
import { alvheim } from "../../../world/eldenmoor/locations/alvheim";
import { nannaDialogue } from "./dialogue";

export const nanna = {
  id: "nanna",
  name: "Nanna",
  title: "Antiquities Collector",
  nodeId: alvheim.id,
  description:
    "An inquisitive collector who preserves small remnants of Eldermoor's past.",
  dialogue: nannaDialogue,
} satisfies NpcDefinition;
