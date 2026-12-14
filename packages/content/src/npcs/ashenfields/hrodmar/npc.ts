import type { NpcDefinition } from "@glodvaka/domain";
import { muspelgard } from "../../../world/ashenfields/locations/muspelgard";
import { hrodmarDialogue } from "./dialogue";

export const hrodmar = {
  id: "hrodmar",
  name: "Hrodmar",
  title: "Forge Apprentice",
  nodeId: muspelgard.id,
  description:
    "An earnest apprentice who is learning to work under Ivar's exacting supervision.",
  dialogue: hrodmarDialogue,
} satisfies NpcDefinition;
