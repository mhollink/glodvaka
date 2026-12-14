import type { NpcDefinition } from "@glodvaka/domain";
import { saltwindCove } from "../../../world/westshore/sites/saltwind-cove";
import { sivDialogue } from "./dialogue";

export const siv = {
  id: "siv",
  name: "Siv",
  title: "Beachcomber",
  nodeId: saltwindCove.id,
  description:
    "A curious wanderer who examines the objects washed ashore by the tides.",
  dialogue: sivDialogue,
} satisfies NpcDefinition;
