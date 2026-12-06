import type { NpcDefinition } from "@glodvaka/domain";
import { eldenvik } from "../../../world/goldvale/locations/eldenvik";
import { astridDialogue } from "./dialogue";

export const astridHearthkeeper = {
  id: "astrid-hearthkeeper",
  name: "Astrid Hearthkeeper",
  title: "Village Elder",
  nodeId: eldenvik.id,
  description:
    "A respected elder of Eldenvik, entrusted with preserving the stories and traditions of Goldvale.",
  dialogue: astridDialogue,
} satisfies NpcDefinition;
