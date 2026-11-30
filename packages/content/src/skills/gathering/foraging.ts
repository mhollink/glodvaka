import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const foraging = {
  id: "foraging",
  name: "Foraging",
  category: "gathering",
  icon: { name: "sprout", color: skillColors.gathering },
} satisfies SkillDefinition;
