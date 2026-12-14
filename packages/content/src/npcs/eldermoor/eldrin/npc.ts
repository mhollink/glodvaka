import type { NpcDefinition } from "@glodvaka/domain";
import { alvheim } from "../../../world/eldenmoor/locations/alvheim";
import { eldrinDialogue } from "./dialogue";

export const eldrin = {
  id: "eldrin",
  name: "Eldrin",
  title: "Keeper of the Runeforge",
  nodeId: alvheim.id,
  description:
    "A devoted custodian who maintains the ancient runeforge while studying its history.",
  dialogue: eldrinDialogue,
} satisfies NpcDefinition;
