import type { NpcDefinition } from "@glodvaka/domain";
import { cinderWastes } from "../../../world/ashenfields/sites/cinder-wastes";
import { tyrvaldDialogue } from "./dialogue";

export const tyrvald = {
  id: "tyrvald",
  name: "Tyrvald",
  title: "Lone Sentinel",
  nodeId: cinderWastes.id,
  description:
    "A solitary veteran who watches the southern wastes for reasons he rarely explains.",
  dialogue: tyrvaldDialogue,
} satisfies NpcDefinition;
