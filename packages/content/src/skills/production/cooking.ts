import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const cooking = {
  id: "cooking",
  name: "Cooking",
  category: "production",
  icon: { name: "cooking-pot", color: skillColors.production },
} satisfies SkillDefinition;
