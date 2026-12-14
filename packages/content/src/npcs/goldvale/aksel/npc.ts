import type { NpcDefinition } from "@glodvaka/domain";
import { greenwood } from "../../../world/goldvale/sites/greenwood";
import { akselDialogue } from "./dialogue";

export const aksel = {
  id: "aksel",
  name: "Aksel",
  title: "Woodsman",
  nodeId: greenwood.id,
  description:
    "A solitary woodsman who has spent most of his life beneath Goldvale's trees.",
  dialogue: akselDialogue,
} satisfies NpcDefinition;
