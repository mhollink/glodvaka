import type { NpcDefinition } from "@glodvaka/domain";
import { greywaterCoast } from "../../../world/westshore/sites/greywater-coast";
import { rolfDialogue } from "./dialogue";

export const rolf = {
  id: "rolf",
  name: "Rolf",
  title: "Veteran Fisherman",
  nodeId: greywaterCoast.id,
  description:
    "An experienced coastal fisherman who remembers a lifetime of changing tides.",
  dialogue: rolfDialogue,
} satisfies NpcDefinition;
