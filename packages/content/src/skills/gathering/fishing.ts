import type { SkillDefinition } from "@runemark/domain";
import { skillColors } from "../skill-colors";

export const fishing = {
  id: "fishing",
  name: "Fishing",
  category: "gathering",
  icon: { name: "fish", color: skillColors.gathering },
} satisfies SkillDefinition;
