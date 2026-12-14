import type { NpcDefinition } from "@glodvaka/domain";
import { stormvale } from "../../../world/frosthollow/locations/stormvale";
import { hildaDialogue } from "./dialogue";

export const hilda = {
  id: "hilda",
  name: "Hilda",
  title: "Keeper of Northern Tales",
  nodeId: stormvale.id,
  description:
    "An elderly storyteller who preserves the accounts of Frosthollow's earliest settlers.",
  dialogue: hildaDialogue,
} satisfies NpcDefinition;
