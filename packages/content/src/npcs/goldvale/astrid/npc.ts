import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { astridDialogue } from "./dialogue";

export const astrid = {
  id: "astrid",
  name: "Astrid",
  title: "Village Elder",
  nodeId: eldenvik.id,
  description:
    "A respected elder of Eldenvik, entrusted with preserving the stories and traditions of Goldvale.",
  dialogue: astridDialogue,
} satisfies NpcDefinition;
