import type { NpcDefinition } from "@glodvaka/domain";
import { thornbridge } from "../../../world/eldenmoor/locations/thornbridge";
import { livDialogue } from "./dialogue";

export const liv = {
  id: "liv",
  name: "Liv",
  title: "Forest Warden",
  nodeId: thornbridge.id,
  description:
    "A watchful protector who encourages travellers to respect Eldermoor's ancient woods.",
  dialogue: livDialogue,
} satisfies NpcDefinition;
