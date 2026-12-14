import type { NpcDefinition } from "@glodvaka/domain";
import { ravnvik } from "../../../world/westshore/locations/ravnvik";
import { alfhildDialogue } from "./dialogue";

export const alfhild = {
  id: "alfhild",
  name: "Alfhild",
  title: "General Trader",
  nodeId: ravnvik.id,
  description:
    "A discerning trader who takes pride in keeping useful goods within reach of ordinary folk.",
  dialogue: alfhildDialogue,
} satisfies NpcDefinition;
