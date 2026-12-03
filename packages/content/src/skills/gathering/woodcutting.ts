import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const woodcutting = {
  id: "woodcutting",
  name: "Woodcutting",
  category: "gathering",
  icon: { name: "woodcutting", color: skillColors.gathering },
} satisfies SkillDefinition;
