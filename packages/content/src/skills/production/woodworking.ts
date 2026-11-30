import type { SkillDefinition } from "@glodvaka/domain";
import { skillColors } from "../skill-colors";

export const woodworking = {
  id: "woodworking",
  name: "Woodworking",
  category: "production",
  icon: { name: "hammer", color: skillColors.production },
} satisfies SkillDefinition;
