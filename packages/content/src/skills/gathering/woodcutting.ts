import type { SkillDefinition } from "@runemark/domain";
import { skillColors } from "../skill-colors";

export const woodcutting = {
  id: "woodcutting",
  name: "Woodcutting",
  category: "gathering",
  icon: { name: "axe", color: skillColors.gathering },
} satisfies SkillDefinition;
