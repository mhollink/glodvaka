import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const attack = {
  id: "attack",
  name: "Attack",
  category: "combat",
  icon: { name: "swords", color: skillColors.combat },
} satisfies SkillDefinition;
