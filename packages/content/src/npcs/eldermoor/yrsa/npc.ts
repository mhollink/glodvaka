import type { NpcDefinition } from "@glodvaka/domain";
import { thornbridge } from "../../../world/eldenmoor/locations/thornbridge";
import { yrsaDialogue } from "./dialogue";

export const yrsa = {
  id: "yrsa",
  name: "Yrsa",
  title: "Herbalist",
  nodeId: thornbridge.id,
  description:
    "A knowledgeable gatherer who studies the uses and dangers of woodland plants.",
  dialogue: yrsaDialogue,
} satisfies NpcDefinition;
