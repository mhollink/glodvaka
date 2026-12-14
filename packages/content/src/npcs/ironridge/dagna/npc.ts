import type { NpcDefinition } from "@glodvaka/domain";
import { grjotvik } from "../../../world/ironridge/locations/grjotvik";
import { dagnaDialogue } from "./dialogue";

export const dagna = {
  id: "dagna",
  name: "Dagna",
  title: "Kiln Master",
  nodeId: grjotvik.id,
  description:
    "A craftswoman experienced in maintaining kilns and controlling their heat.",
  dialogue: dagnaDialogue,
} satisfies NpcDefinition;
