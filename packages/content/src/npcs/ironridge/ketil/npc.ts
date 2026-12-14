import type { NpcDefinition } from "@glodvaka/domain";
import { stonehallRuins } from "../../../world/ironridge/sites/stonehall-ruins";
import { ketilDialogue } from "./dialogue";

export const ketil = {
  id: "ketil",
  name: "Ketil",
  title: "Ruin Surveyor",
  nodeId: stonehallRuins.id,
  description:
    "A careful surveyor recording the remains of structures lost to time.",
  dialogue: ketilDialogue,
} satisfies NpcDefinition;
