import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const fishing = {
  id: "fishing",
  name: "Fishing",
  category: "gathering",
  icon: { name: "fish", color: skillColors.gathering },
} satisfies SkillDefinition;
