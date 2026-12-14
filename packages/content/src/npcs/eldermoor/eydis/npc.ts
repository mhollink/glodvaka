import type { NpcDefinition } from "@glodvaka/domain";
import { myrheim } from "../../../world/eldenmoor/locations/myrheim";
import { eydisDialogue } from "./dialogue";

export const eydis = {
  id: "eydis",
  name: "Eydis",
  title: "Timber Keeper",
  nodeId: myrheim.id,
  description:
    "A practical organiser who sorts and cares for the wood gathered around Myrheim.",
  dialogue: eydisDialogue,
} satisfies NpcDefinition;
