import type { SkillDefinition } from "@runemark/domain";
import { skillColors } from "../skill-colors";

export const mining = {
  id: "mining",
  name: "Mining",
  category: "gathering",
  icon: { name: "pickaxe", color: skillColors.gathering },
} satisfies SkillDefinition;
