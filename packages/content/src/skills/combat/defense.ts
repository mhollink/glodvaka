import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const defense = {
  id: "defense",
  name: "Defense",
  category: "combat",
  icon: { name: "shield", color: skillColors.combat },
} satisfies SkillDefinition;
