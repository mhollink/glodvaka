import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const strength = {
  id: "strength",
  name: "Strength",
  category: "combat",
  icon: { name: "muscle", color: skillColors.combat },
} satisfies SkillDefinition;
